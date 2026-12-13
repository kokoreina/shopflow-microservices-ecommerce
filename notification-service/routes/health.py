from fastapi import APIRouter, HTTPException
from messaging.consumer import ready

router = APIRouter()


@router.get("/health")
def health():
    if not ready.is_set():
        raise HTTPException(503)
    return {"listening": True}
