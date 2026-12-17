class RiskEngine:
    SEVERITY_SCORE = {
        "Low": 0.25,
        "Medium": 0.50,
        "High": 0.75,
        "Critical": 1.00,
    }

    def calculate(self, severity: str, anomaly_score: float = 0.0) -> dict:
        base = self.SEVERITY_SCORE.get(severity, 0.25)
        score = round(min(1.0, base * 0.7 + max(0.0, anomaly_score) * 0.3), 4)
        if score >= 0.85:
            level = "Critical"
        elif score >= 0.65:
            level = "High"
        elif score >= 0.40:
            level = "Medium"
        else:
            level = "Low"
        return {"risk_score": score, "risk_level": level}