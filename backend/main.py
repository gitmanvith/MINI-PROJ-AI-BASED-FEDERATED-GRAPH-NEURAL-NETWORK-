
from datetime import datetime, timezone
import sqlite3
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from connections.router import router as connections_router
from connections.service import (
    DATABASE_PATH,
    initialize_connections_table,
    touch_registered_devices,
)
from detection.anomaly_detector import AnomalyDetector
from detection.classifier import ThreatClassifier
from detection.risk_engine import RiskEngine
from graph_engine.graph_builder import GraphBuilder
from graph_engine.graph_features import extract_graph_features
from graph_engine.graphsage_model import GraphSAGEModel
from monitoring.traffic_processor import TrafficProcessor


DB_PATH = DATABASE_PATH


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database() -> None:
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS events (
                id TEXT PRIMARY KEY,
                source TEXT NOT NULL,
                destination TEXT NOT NULL,
                event_type TEXT NOT NULL,
                severity TEXT NOT NULL,
                status TEXT NOT NULL,
                time TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS network_flows (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                time TEXT NOT NULL,
                incoming INTEGER NOT NULL,
                outgoing INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS telemetry (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                source TEXT NOT NULL,
                destination TEXT NOT NULL,
                source_port INTEGER NOT NULL,
                destination_port INTEGER NOT NULL,
                protocol TEXT NOT NULL,
                bytes_sent INTEGER NOT NULL,
                bytes_received INTEGER NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        existing_events = connection.execute(
            "SELECT COUNT(*) AS count FROM events"
        ).fetchone()["count"]

        if existing_events == 0:
            seed_events = [
                ("EVT-001", "192.168.1.105", "10.0.0.24",
                 "Unusual communication frequency", "High", "Investigating", "11:24:15"),
                ("EVT-002", "192.168.1.118", "10.0.0.31",
                 "Abnormal traffic volume", "Medium", "Open", "11:22:42"),
                ("EVT-003", "192.168.1.203", "10.0.0.19",
                 "Unknown communication pattern", "Critical", "Investigating", "11:20:09"),
                ("EVT-004", "192.168.1.145", "10.0.0.12",
                 "Repeated connection attempts", "Low", "Resolved", "11:18:33"),
                ("EVT-005", "192.168.1.110", "10.0.0.42",
                 "Unusual data transfer", "High", "Open", "11:15:20"),
            ]

            connection.executemany(
                """
                INSERT INTO events
                (id, source, destination, event_type, severity, status, time, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                [(*event, utc_now()) for event in seed_events],
            )

        existing_flows = connection.execute(
            "SELECT COUNT(*) AS count FROM network_flows"
        ).fetchone()["count"]

        if existing_flows == 0:
            seed_flows = [
                ("09:00", 420, 310),
                ("09:30", 580, 390),
                ("10:00", 490, 350),
                ("10:30", 720, 460),
                ("11:00", 650, 420),
                ("11:30", 850, 570),
                ("12:00", 690, 490),
                ("12:30", 940, 620),
            ]

            connection.executemany(
                """
                INSERT INTO network_flows
                (time, incoming, outgoing, created_at)
                VALUES (?, ?, ?, ?)
                """,
                [
                    (time, incoming, outgoing, utc_now())
                    for time, incoming, outgoing in seed_flows
                ],
            )
        initialize_connections_table(connection)


class EventCreate(BaseModel):
    source: str = Field(min_length=1, max_length=100)
    destination: str = Field(min_length=1, max_length=100)
    event_type: str = Field(min_length=1, max_length=200)
    severity: Literal["Low", "Medium", "High", "Critical"] | None = None
    status: Literal["Open", "Investigating", "Resolved"] = "Open"
    time: str | None = None


class FlowCreate(BaseModel):
    time: str = Field(min_length=1, max_length=20)
    incoming: int = Field(ge=0)
    outgoing: int = Field(ge=0)


class TelemetryCreate(BaseModel):
    source: str = Field(min_length=1, max_length=100)
    destination: str = Field(min_length=1, max_length=100)
    source_port: int = Field(ge=0, le=65535)
    destination_port: int = Field(ge=0, le=65535)
    protocol: str = Field(min_length=1, max_length=20)
    bytes_sent: int = Field(ge=0)
    bytes_received: int = Field(ge=0)


initialize_database()

threat_classifier = ThreatClassifier()
risk_engine = RiskEngine()
traffic_processor = TrafficProcessor()
anomaly_detector = AnomalyDetector()


app = FastAPI(
    title="PRISM-IDS Backend",
    description="API for network monitoring and federated intrusion detection.",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(connections_router)


@app.post("/api/telemetry", status_code=201)
def receive_telemetry(item: TelemetryCreate):
    timestamp = utc_now()
    with get_connection() as connection:
        connection.execute(
            """
            INSERT INTO telemetry
            (source, destination, source_port, destination_port,
             protocol, bytes_sent, bytes_received, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                item.source,
                item.destination,
                item.source_port,
                item.destination_port,
                item.protocol.upper(),
                item.bytes_sent,
                item.bytes_received,
                timestamp,
            ),
        )
        touch_registered_devices(
            connection,
            {item.source, item.destination},
            timestamp,
        )

    return {
        "status": "received",
        "timestamp": timestamp,
    }


@app.get("/api/telemetry")
def get_telemetry(limit: int = 200):
    if limit < 1 or limit > 1000:
        raise HTTPException(
            status_code=422,
            detail="limit must be between 1 and 1000",
        )

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, source, destination, source_port, destination_port,
                   protocol, bytes_sent, bytes_received, created_at
            FROM telemetry
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()

    return [dict(row) for row in rows]


@app.get("/api/health")
def health():
    return {
        "status": "operational",
        "service": "prism-ids-backend",
        "timestamp": utc_now(),
    }


@app.get("/api/overview")
def overview():
    with get_connection() as connection:
        event_count = connection.execute(
            "SELECT COUNT(*) AS count FROM events"
        ).fetchone()["count"]

        open_count = connection.execute(
            "SELECT COUNT(*) AS count FROM events WHERE status != 'Resolved'"
        ).fetchone()["count"]

        latest_flow = connection.execute(
            "SELECT COALESCE(SUM(incoming + outgoing), 0) AS total "
            "FROM network_flows"
        ).fetchone()["total"]

    return {
        "networkNodes": 2480,
        "activeThreats": open_count,
        "federatedClients": "3 / 3",
        "systemHealth": 98.6,
        "totalRecordedFlows": latest_flow,
        "eventCount": event_count,
        "timestamp": utc_now(),
    }


@app.get("/api/traffic")
def traffic():
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT time, incoming, outgoing FROM network_flows "
            "ORDER BY id"
        ).fetchall()

    return [dict(row) for row in rows]


@app.post("/api/traffic", status_code=201)
def add_flow(flow: FlowCreate):
    with get_connection() as connection:
        connection.execute(
            """
            INSERT INTO network_flows (time, incoming, outgoing, created_at)
            VALUES (?, ?, ?, ?)
            """,
            (flow.time, flow.incoming, flow.outgoing, utc_now()),
        )

    return flow.model_dump()


@app.get("/api/events")
def events(severity: str | None = None, limit: int = 100):
    if limit < 1 or limit > 500:
        raise HTTPException(
            status_code=422,
            detail="limit must be between 1 and 500",
        )

    query = """
        SELECT id, source, destination,
               event_type AS type, severity, status, time
        FROM events
    """

    parameters: list[object] = []

    if severity and severity.lower() != "all":
        query += " WHERE severity = ?"
        parameters.append(severity.title())

    query += " ORDER BY created_at DESC LIMIT ?"
    parameters.append(limit)

    with get_connection() as connection:
        rows = connection.execute(query, parameters).fetchall()

    return [dict(row) for row in rows]


@app.post("/api/events", status_code=201)
def create_event(event: EventCreate):
    with get_connection() as connection:
        event_id = f"EVT-{utc_now().replace('-', '').replace(':', '')[-12:]}"

        existing = connection.execute(
            "SELECT id FROM events WHERE id = ?",
            (event_id,),
        ).fetchone()

        if existing:
            event_id = f"EVT-{datetime.now(timezone.utc).timestamp():.0f}"

        time_value = event.time or datetime.now(timezone.utc).strftime("%H:%M:%S")
        severity_value = event.severity or threat_classifier.classify(event.event_type)

        connection.execute(
            """
            INSERT INTO events
            (id, source, destination, event_type, severity, status, time, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                event_id,
                event.source,
                event.destination,
                event.event_type,
                severity_value,
                event.status,
                time_value,
                utc_now(),
            ),
        )

    return {
        "id": event_id,
        "source": event.source,
        "destination": event.destination,
        "type": event.event_type,
        "severity": severity_value,
        "status": event.status,
        "time": time_value,
    }


@app.get("/api/federation")
def federation():
    organizations = [
        {
            "id": "ORG-001",
            "name": "Organization Alpha",
            "location": "Primary Organization",
            "status": "Connected",
            "round": "Round 08",
            "contribution": "Updated",
        },
        {
            "id": "ORG-002",
            "name": "Organization Beta",
            "location": "Partner Organization",
            "status": "Connected",
            "round": "Round 08",
            "contribution": "Updated",
        },
        {
            "id": "ORG-003",
            "name": "Organization Gamma",
            "location": "Partner Organization",
            "status": "Disconnected",
            "round": "Round 07",
            "contribution": "Pending",
        },
        {
            "id": "ORG-004",
            "name": "Organization Delta",
            "location": "Partner Organization",
            "status": "Connected",
            "round": "Round 08",
            "contribution": "Updated",
        },
    ]

    rounds = [
        {
            "id": "FL-008",
            "round": "Round 08",
            "model": "PRISM-GNN v0.8",
            "participants": "3 / 4",
            "status": "Completed",
            "date": "15 Dec 2026",
        },
        {
            "id": "FL-007",
            "round": "Round 07",
            "model": "PRISM-GNN v0.7",
            "participants": "4 / 4",
            "status": "Completed",
            "date": "14 Dec 2026",
        },
        {
            "id": "FL-006",
            "round": "Round 06",
            "model": "PRISM-GNN v0.6",
            "participants": "4 / 4",
            "status": "Completed",
            "date": "13 Dec 2026",
        },
    ]

    return {
        "summary": {
            "organizations": 4,
            "rounds": 8,
            "globalModel": "v0.8",
            "rawDataSharing": "Not enabled",
        },
        "organizations": organizations,
        "rounds": rounds,
    }


@app.get("/api/infrastructure")
def infrastructure():
    return {
        "coordinator": "Disconnected",
        "components": [
            {
                "name": "Network Monitor",
                "status": "Online",
                "description": "Local traffic observer",
            },
            {
                "name": "Graph Analyzer",
                "status": "Ready",
                "description": "GraphSAGE intelligence engine",
            },
            {
                "name": "Anomaly Detector",
                "status": "Ready",
                "description": "Threat scoring service",
            },
            {
                "name": "Federated Client",
                "status": "Standby",
                "description": "Protected update participant",
            },
        ],
        "timestamp": utc_now(),
    }


@app.post("/api/analyze")
def analyze_event(event: EventCreate):
    inferred_severity = threat_classifier.classify(event.event_type)
    severity = event.severity or inferred_severity
    risk = risk_engine.calculate(severity)

    return {
        "event_type": event.event_type,
        "inferred_severity": inferred_severity,
        "severity": severity,
        **risk,
    }


@app.get("/api/graph")
def graph_intelligence():
    with get_connection() as connection:
        telemetry_rows = connection.execute(
            """
            SELECT source, destination, protocol AS type,
                   'Low' AS severity,
                   (bytes_sent + bytes_received) AS weight
            FROM telemetry
            """
        ).fetchall()

        if telemetry_rows:
            records = [dict(row) for row in telemetry_rows]
            data_source = "live_telemetry"
        else:
            event_rows = connection.execute(
                """
                SELECT source, destination, event_type AS type, severity
                FROM events
                """
            ).fetchall()

            records = [dict(row) for row in event_rows]
            data_source = "demo_events"

    builder = GraphBuilder().from_records(records)
    features = extract_graph_features(records)

    neighbors = {
        node: builder.neighbors(node)
        for node in builder.nodes()
    }

    embeddings = GraphSAGEModel().aggregate(features, neighbors)
    risks = GraphSAGEModel().predict_risk(embeddings)

    graph = builder.to_dict()

    for node in graph["nodes"]:
        node["risk"] = risks.get(node["id"], 0.0)

    return {
        "graph": graph,
        "node_count": len(graph["nodes"]),
        "edge_count": len(graph["edges"]),
        "data_source": data_source,
    }


@app.get("/api/traffic-summary")
def traffic_summary():
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT time, incoming, outgoing FROM network_flows ORDER BY id"
        ).fetchall()

    records = [dict(row) for row in rows]
    summary = traffic_processor.summarize(records)

    incoming = [record["incoming"] for record in records]
    outgoing = [record["outgoing"] for record in records]

    summary["incoming_anomalies"] = anomaly_detector.detect(incoming)
    summary["outgoing_anomalies"] = anomaly_detector.detect(outgoing)

    return summary
