import hashlib
import hmac
import os
import re


IP_PATTERN = re.compile(r"^(?:\d{1,3}\.){3}\d{1,3}$")


def anonymize_ip(address: str, salt: str | None = None) -> str:
    if not IP_PATTERN.match(address):
        return "[invalid-ip]"
    secret = (salt or os.getenv("PRISM_ANONYMIZATION_SALT", "prism-local-salt")).encode()
    digest = hmac.new(secret, address.encode(), hashlib.sha256).hexdigest()[:12]
    return f"anon-{digest}"


def anonymize_text(text: str) -> str:
    return re.sub(
        r"\b(?:\d{1,3}\.){3}\d{1,3}\b",
        lambda match: anonymize_ip(match.group(0)),
        text,
    )