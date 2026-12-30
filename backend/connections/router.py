from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from connections.service import (
    build_connections_snapshot,
    open_database,
    record_heartbeat,
    register_device,
)


router = APIRouter(prefix="/api/connections", tags=["connections"])


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


class DeviceCreate(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    address: str = Field(min_length=1, max_length=100)
    device_type: str = Field(default="Other", min_length=1, max_length=40)
    connection_type: Literal["Network", "Bluetooth"] = "Network"


@router.get("")
def get_connections():
    with open_database() as connection:
        snapshot = build_connections_snapshot(connection)
    return snapshot


@router.post("/devices", status_code=201)
def create_device(device: DeviceCreate):
    name = device.name.strip()
    address = device.address.strip()
    device_type = device.device_type.strip()
    if not name or not address or not device_type:
        raise HTTPException(
            status_code=422,
            detail="Name, address, and device type cannot be blank",
        )

    with open_database() as connection:
        registered = register_device(
            connection,
            name,
            address,
            device_type,
            utc_now(),
            device.connection_type,
        )
    return registered


@router.post("/devices/{device_id}/heartbeat")
def device_heartbeat(device_id: str):
    timestamp = utc_now()
    with open_database() as connection:
        updated = record_heartbeat(connection, device_id, timestamp)
    if not updated:
        raise HTTPException(status_code=404, detail="Device is not registered")
    return {"id": device_id, "status": "Online", "last_seen": timestamp}
