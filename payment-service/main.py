from contextlib import asynccontextmanager
from fastapi import FastAPI
from db.connection import pool
from repositories import payments
from routes.payments import router


@asynccontextmanager
async def lifespan(app):
    pool.open(wait=True)
    try:
        payments.init()
        yield
    finally:
        pool.close()


app = FastAPI(lifespan=lifespan)
app.include_router(router)
