ROLE_PERMISSIONS = {
    "viewer": {"health:read", "traffic:read", "events:read", "federation:read"},
    "analyst": {"health:read", "traffic:read", "traffic:write",
                "events:read", "events:write", "federation:read"},
    "admin": {"*"},
}


class AccessControl:
    def can(self, role: str, permission: str) -> bool:
        permissions = ROLE_PERMISSIONS.get(role.lower(), set())
        return "*" in permissions or permission in permissions

    def require(self, role: str, permission: str) -> None:
        if not self.can(role, permission):
            raise PermissionError(
                f"Role '{role}' cannot perform '{permission}'"
            )