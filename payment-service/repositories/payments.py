from db.connection import pool


def init():
    with pool.connection() as db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS payments(id TEXT PRIMARY KEY,order_id TEXT UNIQUE,user_id TEXT,amount INTEGER,status TEXT)"
        )


def record(data, result):
    with pool.connection() as db:
        return db.execute(
            "INSERT INTO payments VALUES (%s,%s,%s,%s,%s) RETURNING *",
            (result["id"], data.order_id, data.user_id, data.amount, result["status"]),
        ).fetchone()


def lookup(payment_id, user_id):
    with pool.connection() as db:
        return db.execute(
            "SELECT * FROM payments WHERE id=%s AND user_id=%s", (payment_id, user_id)
        ).fetchone()
