from datetime import datetime, timezone
from threading import Lock
from typing import Iterable, Mapping


class TrafficCollector:
    def __init__(self):
        self._flows: list[dict] = []
        self._lock = Lock()

    def collect(self, incoming: int, outgoing: int, time: str | None = None) -> dict:
        record = {
            "time": time or datetime.now(timezone.utc).strftime("%H:%M:%S"),
            "incoming": max(0, int(incoming)),
            "outgoing": max(0, int(outgoing)),
        }
        with self._lock:
            self._flows.append(record)
        return record

    def get_flows(self) -> list[dict]:
        with self._lock:
            return [dict(record) for record in self._flows]

    def add_flows(self, records: Iterable[Mapping]) -> None:
        for record in records:
            self.collect(
                incoming=int(record.get("incoming", 0)),
                outgoing=int(record.get("outgoing", 0)),
                time=str(record.get("time", "")) or None,
            )