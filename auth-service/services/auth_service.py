import os, secrets
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError
from fastapi import HTTPException
from auth.jwt_helper import issue, decode
from repositories import users
from utils.email import normalize

hasher = PasswordHasher()


def role_for(code):
    expected = os.getenv("ADMIN_CODE")
    return (
        "admin"
        if expected and secrets.compare_digest(code.encode(), expected.encode())
        else "customer"
    )


def register(data):
    user = users.create(
        normalize(data.email), hasher.hash(data.password), role_for(data.admin_code)
    )
    if not user:
        raise HTTPException(409, "Email already registered")
    return {"token": issue(user)}


def login(data):
    user = users.find(normalize(data.email))
    try:
        if user and hasher.verify(user["password"], data.password):
            return {"token": issue(user)}
    except VerifyMismatchError:
        pass
    raise HTTPException(401, "Invalid credentials")


def verify(token):
    return decode(token)
