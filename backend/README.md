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

Data is stored in `backend/prism.db`.