from typing import Iterable, Mapping


class TrafficProcessor:
    def normalize(self, record: Mapping) -> dict:
        return {
            "time": str(record.get("time", "")),
            "incoming": max(0, int(record.get("incoming", 0))),
            "outgoing": max(0, int(record.get("outgoing", 0))),
        }

    def summarize(self, records: Iterable[Mapping]) -> dict:
        normalized = [self.normalize(record) for record in records]
        incoming = sum(record["incoming"] for record in normalized)
        outgoing = sum(record["outgoing"] for record in normalized)
        return {
            "incoming": incoming,
            "outgoing": outgoing,
            "total": incoming + outgoing,
            "flow_count": len(normalized),
        }