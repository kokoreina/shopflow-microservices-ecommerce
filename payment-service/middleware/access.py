import os, secrets, jwt
from fastapi import Header, HTTPException


def internal(x_service_key: str = Header()):
    if not secrets.compare_digest(x_service_key, os.environ["SERVICE_KEY"]):
        raise HTTPException(403)


def owner(authorization: str = Header()):
    try:
        return jwt.decode(
            authorization.removeprefix("Bearer "),
            os.environ["JWT_SECRET"],
            algorithms=["HS256"],
        )["sub"]
    except jwt.InvalidTokenError:
        raise HTTPException(401)
