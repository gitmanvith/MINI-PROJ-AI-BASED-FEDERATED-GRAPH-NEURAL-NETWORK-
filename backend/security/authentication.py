import os
import secrets
from fastapi import Header, HTTPException


class AuthenticationService:
    def __init__(self, api_key: str | None = None):
        self.api_key = api_key or os.getenv("PRISM_API_KEY")

    def authenticate(self, authorization: str | None) -> bool:
        if not self.api_key:
            return True
        if not authorization or not authorization.startswith("Bearer "):
            return False
        token = authorization.removeprefix("Bearer ").strip()
        return secrets.compare_digest(token, self.api_key)


authentication_service = AuthenticationService()


def require_api_key(authorization: str | None = Header(default=None)) -> None:
    if not authentication_service.authenticate(authorization):
        raise HTTPException(status_code=401, detail="Invalid or missing API key")