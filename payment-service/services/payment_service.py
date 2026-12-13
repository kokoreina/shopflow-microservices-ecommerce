from clients.stripe_client import create_intent
from repositories.payments import record
from messaging.payment_publisher import completed
from utils.events import receipt


def successful(result):
    return result["status"] == "succeeded"


def charge(data):
    payment = record(data, create_intent(data.amount, data.order_id))
    if successful(payment):
        completed(receipt(payment, data.email))
    return payment
