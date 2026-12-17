import os


try:
    from cryptography.fernet import Fernet, InvalidToken
except ImportError:
    Fernet = None
    InvalidToken = Exception


class EncryptionService:
    def __init__(self, key: str | None = None):
        if Fernet is None:
            raise RuntimeError("cryptography is required for EncryptionService")

        key_value = key or os.getenv("PRISM_ENCRYPTION_KEY")
        if key_value:
            self._fernet = Fernet(key_value.encode())
        else:
            self._fernet = Fernet(Fernet.generate_key())

    def encrypt(self, value: str) -> str:
        return self._fernet.encrypt(value.encode()).decode()

    def decrypt(self, value: str) -> str:
        try:
            return self._fernet.decrypt(value.encode()).decode()
        except InvalidToken as error:
            raise ValueError("Invalid encrypted value") from error