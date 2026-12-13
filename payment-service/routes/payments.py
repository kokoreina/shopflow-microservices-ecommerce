from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from middleware.access import internal, owner
from repositories.payments import lookup
from services.payment_service import charge

router = APIRouter()


class Charge(BaseModel):
    order_id: str
    user_id: str
    amount: int = Field(gt=0, lt=100000000)
    email: str


@router.post("/api/payments/charge", dependencies=[Depends(internal)])
def pay(data: Charge):
    return charge(data)


@router.get("/api/payments/{payment_id}")
def get(payment_id: str, user_id=Depends(owner)):
    payment = lookup(payment_id, user_id)
    if not payment:
        raise HTTPException(404)
    return payment
