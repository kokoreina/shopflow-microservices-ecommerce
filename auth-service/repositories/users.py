from db.connection import pool


def init():
    with pool.connection() as db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,email TEXT UNIQUE,password TEXT,role TEXT)"
        )


def create(email, password, role):
    with pool.connection() as db:
        return db.execute(
            "INSERT INTO users(email,password,role) VALUES (%s,%s,%s) ON CONFLICT DO NOTHING RETURNING *",
            (email, password, role),
        ).fetchone()


def find(email):
    with pool.connection() as db:
        return db.execute("SELECT * FROM users WHERE email=%s", (email,)).fetchone()
