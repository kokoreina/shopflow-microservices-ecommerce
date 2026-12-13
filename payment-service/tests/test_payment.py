from services.payment_service import successful


def test_pending():
    assert not successful({"status": "processing"})
