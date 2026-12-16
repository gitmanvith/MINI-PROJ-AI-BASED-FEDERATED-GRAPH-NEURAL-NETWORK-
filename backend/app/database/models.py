from dataclasses import dataclass
from typing import Literal


Severity = Literal["Low", "Medium", "High", "Critical"]
EventStatus = Literal["Open", "Investigating", "Resolved"]


@dataclass(slots=True)
class SecurityEvent:
    id: str
    source: str
    destination: str
    event_type: str
    severity: Severity
    status: EventStatus
    time: str


@dataclass(slots=True)
class NetworkFlow:
    time: str
    incoming: int
    outgoing: int