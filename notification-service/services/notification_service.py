from clients.sendgrid_client import send
from utils.money import dollars


def subject(event, title):
    return f"{title} · {event['order_id']}"


def handle_order_created(event):
    send(
        event["email"],
        subject(event, "Order received"),
        "Thank you for shopping at Shopflow.",
    )


def handle_payment_completed(event):
    send(
        event["email"],
        subject(event, "Payment received"),
        "Paid: " + dollars(event["amount"]),
    )
