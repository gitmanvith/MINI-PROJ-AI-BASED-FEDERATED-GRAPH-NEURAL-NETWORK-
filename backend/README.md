# PRISM-IDS Backend

FastAPI backend for the PRISM-IDS dashboard.

## Run locally

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

API documentation is available at `http://localhost:8000/docs`.

## API routes

- `GET /api/health`
- `GET /api/overview`
- `GET /api/traffic`
- `POST /api/traffic`
- `GET /api/events`
- `POST /api/events`
- `GET /api/federation`
- `GET /api/infrastructure`
- `POST /api/analyze`
- `GET /api/graph`
- `GET /api/traffic-summary`
- `GET /api/connections`
- `POST /api/connections/devices`
- `POST /api/connections/devices/{device_id}/heartbeat`

Data is stored in `backend/prism.db`.

## Device connections

The Connections workspace lists enrolled devices and systems observed in recent
telemetry. Enroll multiple devices with `POST /api/connections/devices`:

```json
{
  "name": "Design workstation",
  "address": "192.168.1.25",
  "device_type": "Desktop"
}
```

The response contains the device ID. Devices are shown as **Pending** until
they send a heartbeat to `/api/connections/devices/{device_id}/heartbeat` or
send telemetry through `POST /api/telemetry` using their registered address.
Telemetry provides the graph edges and updates the registered devices'
last-seen time. The dashboard refreshes its view every five seconds.

The Connections page also supports Bluetooth LE registration through the
browser's Web Bluetooth API. This requires a supported Chromium browser on
HTTPS or localhost and a user-selected GATT-capable device. The browser uses
an origin-specific Bluetooth identifier (not the hardware MAC address) and
sends heartbeats while the tab remains open. Bluetooth registration does not
provide the device's network traffic; an agent must still send telemetry for
network graph edges and volume-based threat signals.

Threat signals are rule-based review cues: outbound telemetry above 10 MB per
source in a rolling five-minute window is flagged, with high severity starting
at 50 MB. This is a basic traffic-volume heuristic, not a confirmation of
compromise or a replacement for endpoint/network monitoring agents.