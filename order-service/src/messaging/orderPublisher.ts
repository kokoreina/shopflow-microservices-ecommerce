import amqp from 'amqplib';
export async function publishOrder(order: {
  id: string;
  email: string;
  total: number;
}) {
  const connection = await amqp.connect(process.env.RABBITMQ_URL!);
  try {
    const channel = await connection.createConfirmChannel();
    await channel.assertQueue('order.created');
    const payload = {
      order_id: order.id,
      email: order.email,
      total: order.total,
      shippingPriority: order.total >= 20000 ? 'express' : 'standard',
    };
    channel.sendToQueue('order.created', Buffer.from(JSON.stringify(payload)), {
      persistent: true,
    });
    await channel.waitForConfirms();
  } finally {
    await connection.close();
  }
}
