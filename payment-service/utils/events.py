def receipt(payment, email):
    return {
        "email": email,
        "order_id": payment["order_id"],
        "amount": payment["amount"],
        "payment_id": payment["id"],
    }
