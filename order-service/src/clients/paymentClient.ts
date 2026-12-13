const PAYMENT_SERVICE_URL =
  process.env.PAYMENT_SERVICE_URL || 'http://payment-service:8005';
export async function charge(order: {
  id: string;
  total: number;
  user_id: string;
  email: string;
}) {
  const res = await fetch(`${PAYMENT_SERVICE_URL}/api/payments/charge`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Service-Key': process.env.SERVICE_KEY!,
    },
    body: JSON.stringify({
      order_id: order.id,
      amount: order.total,
      user_id: order.user_id,
      email: order.email,
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error('Payment unavailable');
  return res.json();
}
