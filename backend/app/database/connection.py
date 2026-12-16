import os
from pathlib import Path

from database.db import Database


DEFAULT_DB_PATH = Path(__file__).resolve().parents[2] / "prism.db"
DB_PATH = Path(os.getenv("PRISM_DB_PATH", str(DEFAULT_DB_PATH)))
database = Database(DB_PATH)


def get_database() -> Database:
    return database