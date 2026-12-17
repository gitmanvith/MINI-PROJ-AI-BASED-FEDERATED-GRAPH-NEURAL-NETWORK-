from statistics import mean, pstdev
from typing import Iterable


class AnomalyDetector:
    def __init__(self, z_threshold: float = 2.0):
        self.z_threshold = z_threshold

    def detect(self, values: Iterable[float]) -> list[bool]:
        samples = [float(value) for value in values]
        if len(samples) < 2:
            return [False for _ in samples]

        average = mean(samples)
        deviation = pstdev(samples)
        if deviation == 0:
            return [False for _ in samples]

        return [
            abs((value - average) / deviation) >= self.z_threshold
            for value in samples
        ]

    def score(self, value: float, baseline: Iterable[float]) -> float:
        samples = [float(item) for item in baseline]
        if not samples:
            return 0.0
        average = mean(samples)
        deviation = pstdev(samples)
        if deviation == 0:
            return 1.0 if float(value) != average else 0.0
        z_score = abs((float(value) - average) / deviation)
        return round(min(1.0, z_score / 4.0), 4)