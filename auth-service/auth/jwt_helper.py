import jwt, os, time


def issue(user):
    return jwt.encode(
        {
            "sub": str(user["id"]),
            "role": user["role"],
            "email": user["email"],
            "exp": int(time.time()) + 3600,
        },
        os.environ["JWT_SECRET"],
        algorithm="HS256",
    )


def decode(token):
    return jwt.decode(
        token,
        os.environ["JWT_SECRET"],
        algorithms=["HS256"],
        options={"require": ["exp", "sub"]},
    )
