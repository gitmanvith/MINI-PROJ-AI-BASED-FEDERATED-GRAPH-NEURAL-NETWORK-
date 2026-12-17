import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator


class Database:
    def __init__(self, db_path: str | Path):
        self.db_path = str(db_path)

    @contextmanager
    def connection(self) -> Iterator[sqlite3.Connection]:
        connection = sqlite3.connect(self.db_path)
        connection.row_factory = sqlite3.Row
        try:
            yield connection
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            connection.close()

    def execute(self, query: str, parameters: tuple = ()) -> list[sqlite3.Row]:
        with self.connection() as connection:
            rows = connection.execute(query, parameters).fetchall()
        return rows

    def execute_write(self, query: str, parameters: tuple = ()) -> int:
        with self.connection() as connection:
            cursor = connection.execute(query, parameters)
            return cursor.lastrowid or cursor.rowcount