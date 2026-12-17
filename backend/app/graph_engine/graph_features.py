from collections import Counter
from typing import Iterable, Mapping


def extract_graph_features(records: Iterable[Mapping]) -> dict[str, dict[str, float]]:
    records = list(records)
    degree: Counter[str] = Counter()
    event_count: Counter[str] = Counter()
    severity_score: Counter[str] = Counter()

    severity_values = {"Low": 1.0, "Medium": 2.0, "High": 3.0, "Critical": 4.0}

    for record in records:
        source = str(record.get("source", ""))
        destination = str(record.get("destination", ""))
        if not source or not destination:
            continue

        degree[source] += 1
        degree[destination] += 1
        event_count[source] += 1
        event_count[destination] += 1

        score = severity_values.get(str(record.get("severity", "Low")), 1.0)
        severity_score[source] += score
        severity_score[destination] += score

    features: dict[str, dict[str, float]] = {}
    for node in degree:
        count = float(event_count[node])
        features[node] = {
            "degree": float(degree[node]),
            "event_count": count,
            "average_severity": severity_score[node] / count if count else 0.0,
        }
    return features