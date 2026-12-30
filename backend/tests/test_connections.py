import sqlite3
import unittest
from datetime import datetime, timedelta, timezone

from connections.service import (
    build_connections_snapshot,
    initialize_connections_table,
    record_heartbeat,
    register_device,
    touch_registered_devices,
)


class ConnectionsServiceTests(unittest.TestCase):
    def setUp(self):
        self.connection = sqlite3.connect(":memory:")
        self.connection.row_factory = sqlite3.Row
        initialize_connections_table(self.connection)
        self.connection.execute(
            """
            CREATE TABLE telemetry (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                source TEXT NOT NULL,
                destination TEXT NOT NULL,
                protocol TEXT NOT NULL,
                bytes_sent INTEGER NOT NULL,
                bytes_received INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        self.now = datetime(2026, 12, 29, 12, 0, tzinfo=timezone.utc)
        self.timestamp = self.now.isoformat(timespec="seconds")

    def tearDown(self):
        self.connection.close()

    def test_existing_device_table_gets_connection_type_column(self):
        legacy_connection = sqlite3.connect(":memory:")
        legacy_connection.execute(
            """
            CREATE TABLE connected_devices (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                address TEXT NOT NULL UNIQUE,
                device_type TEXT NOT NULL,
                created_at TEXT NOT NULL,
                last_seen TEXT
            )
            """
        )

        initialize_connections_table(legacy_connection)
        columns = {
            row[1]
            for row in legacy_connection.execute("PRAGMA table_info(connected_devices)")
        }

        self.assertIn("connection_type", columns)
        legacy_connection.close()

    def test_multiple_devices_register_and_heartbeat_independently(self):
        first = register_device(
            self.connection, "Workstation", "192.168.1.25", "Desktop", self.timestamp
        )
        second = register_device(
            self.connection,
            "Build server",
            "192.168.1.30",
            "Server",
            self.timestamp,
            "Bluetooth",
        )

        self.assertNotEqual(first["id"], second["id"])
        self.assertTrue(record_heartbeat(self.connection, first["id"], self.timestamp))

        snapshot = build_connections_snapshot(self.connection, self.now)
        devices = {device["address"]: device for device in snapshot["devices"]}

        self.assertEqual(len(devices), 2)
        self.assertEqual(devices["192.168.1.25"]["status"], "Online")
        self.assertEqual(devices["192.168.1.30"]["status"], "Pending")
        self.assertEqual(devices["192.168.1.30"]["connection_type"], "Bluetooth")

    def test_recent_telemetry_builds_graph_and_volume_alerts(self):
        self.connection.execute(
            """
            INSERT INTO telemetry
            (source, destination, protocol, bytes_sent, bytes_received, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                "192.168.1.25",
                "203.0.113.8",
                "TCP",
                12 * 1024 * 1024,
                1024,
                self.timestamp,
            ),
        )
        snapshot = build_connections_snapshot(self.connection, self.now)

        self.assertEqual(len(snapshot["devices"]), 2)
        self.assertEqual(snapshot["edges"][0]["connections"], 1)
        self.assertEqual(snapshot["alerts"][0]["severity"], "Medium")
        self.assertEqual(snapshot["devices"][0]["risk"], "Medium")

    def test_high_volume_is_high_severity_and_expired_telemetry_is_ignored(self):
        self.connection.execute(
            """
            INSERT INTO telemetry
            (source, destination, protocol, bytes_sent, bytes_received, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                "192.0.2.25",
                "203.0.113.8",
                "TCP",
                50 * 1024 * 1024,
                0,
                self.timestamp,
            ),
        )
        snapshot = build_connections_snapshot(self.connection, self.now)
        self.assertEqual(snapshot["alerts"][0]["severity"], "High")

        self.connection.execute(
            """
            INSERT INTO telemetry
            (source, destination, protocol, bytes_sent, bytes_received, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                "192.0.2.26",
                "203.0.113.9",
                "TCP",
                100 * 1024 * 1024,
                0,
                (self.now - timedelta(minutes=7)).isoformat(timespec="seconds"),
            ),
        )
        snapshot = build_connections_snapshot(self.connection, self.now)

        self.assertEqual(len(snapshot["alerts"]), 1)
        self.assertNotIn(
            "192.0.2.26",
            {device["address"] for device in snapshot["devices"]},
        )

    def test_telemetry_marks_matching_enrolled_devices_online(self):
        device = register_device(
            self.connection, "Workstation", "192.168.1.25", "Desktop", self.timestamp
        )
        touch_registered_devices(
            self.connection,
            {"192.168.1.25", "203.0.113.8"},
            self.timestamp,
        )

        snapshot = build_connections_snapshot(self.connection, self.now)
        self.assertEqual(snapshot["devices"][0]["id"], device["id"])
        self.assertEqual(snapshot["devices"][0]["status"], "Online")


if __name__ == "__main__":
    unittest.main()
