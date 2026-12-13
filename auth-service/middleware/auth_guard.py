from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer
from jwt import InvalidTokenError
from services.auth_service import verify


def current_user(credentials=Depends(HTTPBearer())):
    try:
        return verify(credentials.credentials)
    except InvalidTokenError:
        raise HTTPException(401, "Invalid token")
