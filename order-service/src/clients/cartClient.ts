import type { Cart } from '../utils/types';
const CART_SERVICE_URL =
  process.env.CART_SERVICE_URL || 'http://cart-service:3003';
export async function getCart(
  userId: string,
  authorization: string,
): Promise<Cart> {
  const res = await fetch(`${CART_SERVICE_URL}/api/cart/${userId}`, {
    headers: { authorization },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error('Cannot read cart');
  return res.json();
}
export async function clearCart(userId: string, authorization: string) {
  const res = await fetch(`${CART_SERVICE_URL}/api/cart/${userId}`, {
    method: 'DELETE',
    headers: { authorization },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error('Cannot clear cart');
}
