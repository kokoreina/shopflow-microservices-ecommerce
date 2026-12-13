import json, os, pika, time, logging
from threading import Event
from services.notification_service import handle_order_created, handle_payment_completed

ready = Event()


class Subscriber:
    def __init__(self, raw):
        self.raw = raw

    def consume(self, name, handler):
        self.raw.queue_declare(queue=name, durable=True)

        def receive(ch, method, props, body):
            try:
                handler(json.loads(body))
            except Exception:
                logging.exception("Delivery failed")
                ch.basic_nack(method.delivery_tag, requeue=not method.redelivered)
            else:
                ch.basic_ack(method.delivery_tag)

        self.raw.basic_consume(queue=name, on_message_callback=receive)


def listen():
    while True:
        try:
            with pika.BlockingConnection(
                pika.URLParameters(os.environ["RABBITMQ_URL"])
            ) as connection:
                channel = Subscriber(connection.channel())
                channel.consume("order.created", handle_order_created)
                channel.consume("payment.completed", handle_payment_completed)
                ready.set()
                channel.raw.start_consuming()
        except pika.exceptions.AMQPError:
            logging.exception("Broker unavailable")
        finally:
            ready.clear()
        time.sleep(3)
