import json, os, pika


class Publisher:
    def __init__(self, raw):
        self.raw = raw
        raw.confirm_delivery()

    def assertQueue(self, name):
        self.raw.queue_declare(queue=name, durable=True)

    def publish(self, name, payload):
        self.raw.basic_publish(
            exchange="",
            routing_key=name,
            body=json.dumps(payload).encode(),
            properties=pika.BasicProperties(delivery_mode=2),
            mandatory=True,
        )


def completed(payload):
    with pika.BlockingConnection(
        pika.URLParameters(os.environ["RABBITMQ_URL"])
    ) as connection:
        channel = Publisher(connection.channel())
        channel.assertQueue("payment.completed")
        channel.publish("payment.completed", payload)
