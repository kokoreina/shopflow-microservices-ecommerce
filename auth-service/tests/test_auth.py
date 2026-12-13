from services.auth_service import verify, role_for
from auth.jwt_helper import issue


def test_identity(monkeypatch):
    monkeypatch.setenv("JWT_SECRET", "x" * 32)
    assert verify(issue({"id": 7, "role": "customer", "email": "a@b.co"}))["sub"] == "7"
    monkeypatch.delenv("ADMIN_CODE", raising=False)
    assert role_for("") == "customer"
