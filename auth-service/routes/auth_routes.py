from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from middleware.auth_guard import current_user
from services.auth_service import register, login

router = APIRouter()


class Credentials(BaseModel):
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", max_length=254)
    password: str = Field(min_length=8, max_length=128)
    admin_code: str = ""


@router.post("/api/auth/register")
def signup(data: Credentials):
    return register(data)


@router.post("/api/auth/login")
def signin(data: Credentials):
    return login(data)


@router.post("/api/auth/verify")
def check(user=Depends(current_user)):
    return user
