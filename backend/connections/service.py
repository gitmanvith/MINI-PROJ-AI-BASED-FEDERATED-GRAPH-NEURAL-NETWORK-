from collections import defaultdict
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
import os
from pathlib import Path
import sqlite3
from typing import Iterator
import uuid


DATABASE_PATH = Path(
    os.getenv(
        "PRISM_DB_PATH",
        str(Path(__file__).resolve().parents[1] / "prism.db"),
    )
)
ONLINE_WINDOW = timedelta(minutes=2)
DETECTION_WINDOW = timedelta(minutes=5)
MEDIUM_OUTBOUND_THRESHOLD = 10 * 1024 * 1024
HIGH_OUTBOUND_THRESHOLD = 50 * 1024 * 1024


@contextmanager
def open_database() -> Iterator[sqlite3.Connection]:
    connection = sqlite3.connect(DATABASE_PATH, timeout=10)
    connection.row_factory = sqlite3.Row
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def initialize_connections_table(connection: sqlite3.Connection) -> None:
    connection.execute(
        """
        CREATE TABLE IF NOT EXISTS connected_devices (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            address TEXT NOT NULL UNIQUE,
            device_type TEXT NOT NULL,
            connection_type TEXT NOT NULL DEFAULT 'Network',
            created_at TEXT NOT NULL,
            last_seen TEXT
        )
        """
    )
    existing_columns = {
        row[1] for row in connection.execute("PRAGMA table_info(connected_devices)")
    }
    if "connection_type" not in existing_columns:
        connection.execute(
            "ALTER TABLE connected_devices "
            "ADD COLUMN connection_type TEXT NOT NULL DEFAULT 'Network'"
        )


def register_device(
    connection: sqlite3.Connection,
    name: str,
    address: str,
    device_type: str,
    timestamp: str,
    connection_type: str = "Network",
) -> dict:
    existing = connection.execute(
        "SELECT id FROM connected_devices WHERE address = ?", (address,)
    ).fetchone()

    if existing:
        device_id = existing["id"]
        connection.execute(
            """
            UPDATE connected_devices
            SET name = ?, device_type = ?, connection_type = ?,
                created_at = ?, last_seen = NULL
            WHERE id = ?
            """,
            (name, device_type, connection_type, timestamp, device_id),
        )
    else:
        device_id = uuid.uuid4().hex
        connection.execute(
            """
            INSERT INTO connected_devices
            (id, name, address, device_type, connection_type, created_at, last_seen)
            VALUES (?, ?, ?, ?, ?, ?, NULL)
            """,
            (device_id, name, address, device_type, connection_type, timestamp),
        )

    return {
        "id": device_id,
        "name": name,
        "address": address,
        "device_type": device_type,
        "connection_type": connection_type,
        "status": "Pending",
        "last_seen": None,
        "registered": True,
    }


def record_heartbeat(
    connection: sqlite3.Connection,
    device_id: str,
    timestamp: str,
) -> bool:
    cursor = connection.execute(
        "UPDATE connected_devices SET last_seen = ? WHERE id = ?",
        (timestamp, device_id),
    )
    return cursor.rowcount > 0


def touch_registered_devices(
    connection: sqlite3.Connection,
    addresses: set[str],
    timestamp: str,
) -> None:
    if not addresses:
        return

    placeholders = ", ".join("?" for _ in addresses)
    connection.execute(
        f"UPDATE connected_devices SET last_seen = ? "
        f"WHERE address IN ({placeholders})",
        (timestamp, *addresses),
    )


def _parse_timestamp(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def build_connections_snapshot(
    connection: sqlite3.Connection,
    now: datetime | None = None,
) -> dict:
    current_time = now or datetime.now(timezone.utc)
    if current_time.tzinfo is None:
        current_time = current_time.replace(tzinfo=timezone.utc)
    current_time = current_time.astimezone(timezone.utc)
    current_iso = current_time.isoformat(timespec="seconds")
    cutoff_iso = (current_time - DETECTION_WINDOW).isoformat(timespec="seconds")

    registered_rows = connection.execute(
        "SELECT id, name, address, device_type, connection_type, created_at, last_seen "
        "FROM connected_devices ORDER BY name COLLATE NOCASE"
    ).fetchall()
    telemetry_rows = connection.execute(
        """
        SELECT source, destination, protocol, bytes_sent, bytes_received,
               created_at AS timestamp
        FROM telemetry
        WHERE created_at >= ?
        ORDER BY id DESC
        LIMIT 5000
        """,
        (cutoff_iso,),
    ).fetchall()

    devices_by_address: dict[str, dict] = {}
    for row in registered_rows:
        last_seen = _parse_timestamp(row["last_seen"])
        status = "Pending" if last_seen is None else (
            "Online" if current_time - last_seen <= ONLINE_WINDOW else "Offline"
        )
        devices_by_address[row["address"]] = {
            "id": row["id"],
            "name": row["name"],
            "address": row["address"],
            "device_type": row["device_type"],
            "connection_type": row["connection_type"],
            "status": status,
            "last_seen": row["last_seen"],
            "registered": True,
            "risk": "Normal",
        }

    edge_totals: dict[tuple[str, str, str], dict] = {}
    outbound_totals: dict[str, int] = defaultdict(int)
    outbound_latest: dict[str, str] = {}
    for row in telemetry_rows:
        source = row["source"]
        destination = row["destination"]
        timestamp = row["timestamp"]
        for address in (source, destination):
            if address not in devices_by_address:
                devices_by_address[address] = {
                    "id": address,
                    "name": address,
                    "address": address,
                    "device_type": "Observed",
                    "connection_type": "Network",
                    "status": "Online",
                    "last_seen": timestamp,
                    "registered": False,
                    "risk": "Normal",
                }

        edge_key = (source, destination, row["protocol"])
        edge = edge_totals.setdefault(
            edge_key,
            {
                "source": source,
                "target": destination,
                "protocol": row["protocol"],
                "connections": 0,
                "bytes_sent": 0,
                "bytes_received": 0,
            },
        )
        edge["connections"] += 1
        edge["bytes_sent"] += row["bytes_sent"]
        edge["bytes_received"] += row["bytes_received"]
        outbound_totals[source] += row["bytes_sent"]
        if source not in outbound_latest or timestamp > outbound_latest[source]:
            outbound_latest[source] = timestamp

    alerts = []
    for address, total_bytes in outbound_totals.items():
        if total_bytes < MEDIUM_OUTBOUND_THRESHOLD:
            continue
        severity = "High" if total_bytes >= HIGH_OUTBOUND_THRESHOLD else "Medium"
        alert = {
            "id": f"outbound-volume-{address}",
            "source": address,
            "severity": severity,
            "type": "Unusually high outbound data volume",
            "details": (
                f"{total_bytes / (1024 * 1024):.1f} MB sent during the last "
                "5 minutes; review this device's activity."
            ),
            "bytes_sent": total_bytes,
            "detected_at": outbound_latest[address],
        }
        alerts.append(alert)
        if address in devices_by_address:
            devices_by_address[address]["risk"] = severity

    severity_order = {"High": 0, "Medium": 1}
    alerts.sort(key=lambda alert: severity_order[alert["severity"]])

    return {
        "generated_at": current_iso,
        "devices": list(devices_by_address.values()),
        "edges": list(edge_totals.values()),
        "alerts": alerts,
        "detection_window_minutes": int(DETECTION_WINDOW.total_seconds() // 60),
        "online_window_seconds": int(ONLINE_WINDOW.total_seconds()),
    }
