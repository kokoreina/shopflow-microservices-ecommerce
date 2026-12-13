from contextlib import asynccontextmanager
from threading import Thread
from fastapi import FastAPI
from messaging.consumer import listen
from routes.health import router


@asynccontextmanager
async def lifespan(app):
    Thread(target=listen, daemon=True).start()
    yield


app = FastAPI(lifespan=lifespan)
app.include_router(router)
