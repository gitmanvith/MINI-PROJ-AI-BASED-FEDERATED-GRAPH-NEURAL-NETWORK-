from typing import Iterable, Mapping


class GraphSAGEModel:
    """Lightweight GraphSAGE-style inference used by the demonstration API."""

    def __init__(self, aggregation: str = "mean"):
        if aggregation not in {"mean", "max"}:
            raise ValueError("aggregation must be 'mean' or 'max'")
        self.aggregation = aggregation

    def aggregate(
        self,
        node_features: Mapping[str, Mapping[str, float]],
        neighbors: Mapping[str, Iterable[str]],
    ) -> dict[str, list[float]]:
        aggregated: dict[str, list[float]] = {}
        for node, features in node_features.items():
            own = [float(features.get("degree", 0)), float(features.get("average_severity", 0))]
            neighbor_values = [
                [
                    float(node_features[neighbor].get("degree", 0)),
                    float(node_features[neighbor].get("average_severity", 0)),
                ]
                for neighbor in neighbors.get(node, [])
                if neighbor in node_features
            ]

            if not neighbor_values:
                aggregated[node] = own
            elif self.aggregation == "max":
                aggregated[node] = [
                    max(own[index], *(values[index] for values in neighbor_values))
                    for index in range(2)
                ]
            else:
                aggregated[node] = [
                    (own[index] + sum(values[index] for values in neighbor_values))
                    / (len(neighbor_values) + 1)
                    for index in range(2)
                ]
        return aggregated

    def predict_risk(self, embeddings: Mapping[str, Iterable[float]]) -> dict[str, float]:
        return {
            node: round(min(1.0, sum(float(value) for value in vector) / 8.0), 4)
            for node, vector in embeddings.items()
        }