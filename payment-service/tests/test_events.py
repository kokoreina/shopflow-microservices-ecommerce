from utils.events import receipt


def test_public_fields():
    event = receipt(dict(id="p", order_id="o", amount=500, user_id="1"), "a@b.co")
    assert "user_id" not in event and event["payment_id"] == "p"
