from services.notification_service import handle_payment_completed


def test_mail(monkeypatch):
    out = []
    monkeypatch.setattr(
        "services.notification_service.send", lambda *args: out.append(args)
    )
    handle_payment_completed(dict(email="a@b.co", amount=999, order_id="42"))
    assert out == [("a@b.co", "Payment received · 42", "Paid: $9.99")]
