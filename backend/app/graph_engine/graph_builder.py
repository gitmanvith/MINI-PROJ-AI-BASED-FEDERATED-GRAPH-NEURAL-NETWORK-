from collections import defaultdict
from typing import Iterable, Mapping


class GraphBuilder:
    """Builds an in-memory network graph from communication records."""

    def __init__(self):
        self.adjacency: dict[str, dict[str, dict[str, float]]] = defaultdict(dict)

    def add_edge(
        self,
        source: str,
        destination: str,
        weight: float = 1.0,
        **attributes,
    ) -> None:
        if not source or not destination:
            raise ValueError("source and destination are required")
        edge = {"weight": float(weight), **attributes}
        self.adjacency[source][destination] = edge
        self.adjacency[destination].setdefault(source, edge)
        self.adjacency.setdefault(source, {})
        self.adjacency.setdefault(destination, {})

    def from_records(self, records: Iterable[Mapping]) -> "GraphBuilder":
        for record in records:
            source = record.get("source")
            destination = record.get("destination")
            if source and destination:
                self.add_edge(
                    str(source),
                    str(destination),
                    weight=float(record.get("weight", 1)),
                    severity=record.get("severity"),
                    event_type=record.get("type"),
                )
        return self

    def nodes(self) -> list[str]:
        return list(self.adjacency)

    def neighbors(self, node: str) -> list[str]:
        return list(self.adjacency.get(node, {}))

    def to_dict(self) -> dict:
        return {
            "nodes": [
                {"id": node, "risk": self.adjacency[node].get("__risk__", 0.0)}
                for node in self.nodes()
            ],
            "edges": [
                {
                    "source": source,
                    "target": destination,
                    "weight": attributes.get("weight", 1.0),
                }
                for source, destinations in self.adjacency.items()
                for destination, attributes in destinations.items()
                if source < destination
            ],
        }