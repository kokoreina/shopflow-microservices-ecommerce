import os, httpx
from uuid import uuid4


def create_intent(amount, order_id):
    key = os.getenv("STRIPE_API_KEY")
    if not key:
        return {"id": "demo_" + uuid4().hex, "status": "succeeded"}
    if not key.startswith("sk_test_"):
        raise ValueError("Only Stripe sandbox supported")
    idempotency_key = f"payment-intent:{order_id}"
    response = httpx.post(
        "https://api.stripe.com/v1/payment_intents",
        headers={"Authorization": f"Bearer {key}", "Idempotency-Key": idempotency_key},
        data={
            "amount": amount,
            "currency": "usd",
            "metadata[order_id]": order_id,
            "payment_method": "pm_card_visa",
            "payment_method_types[]": "card",
            "confirm": "true",
        },
        timeout=12,
    )
    response.raise_for_status()
    return response.json()
