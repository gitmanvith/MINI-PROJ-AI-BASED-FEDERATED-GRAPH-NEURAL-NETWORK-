class ThreatClassifier:
    """Rule-based fallback classifier for demonstration and offline operation."""

    KEYWORDS = {
        "Critical": ("unknown", "malware", "exploit", "intrusion"),
        "High": ("unusual", "abnormal", "transfer", "frequency"),
        "Medium": ("connection", "volume", "pattern"),
        "Low": ("informational", "repeated"),
    }

    def classify(self, event_type: str) -> str:
        text = event_type.lower()
        for severity in ("Critical", "High", "Medium", "Low"):
            if any(keyword in text for keyword in self.KEYWORDS[severity]):
                return severity
        return "Low"