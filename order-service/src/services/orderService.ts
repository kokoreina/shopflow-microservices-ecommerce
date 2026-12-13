import { getCart, clearCart } from '../clients/cartClient';
import { fetchProductById } from '../clients/productClient';
import { charge } from '../clients/paymentClient';
import { publishOrder } from '../messaging/orderPublisher';
import { create, finish } from '../repositories/orderRepository';
import { available } from '../utils/validation';
import type { User, Cart } from '../utils/types';
export async function validate(cart: Cart) {
  if (!cart.items.length || cart.total <= 0) return false;
  for (const item of cart.items) {
    if (!available(item, await fetchProductById(item.id))) return false;
  }
  return true;
}
export async function checkout(user: User, authorization: string) {
  const cart = await getCart(user.sub, authorization);
  if (!(await validate(cart))) return null;
  const order = await create(user, cart);
  await publishOrder(order);
  const payment = await charge(order);
  const paid = payment.status === 'succeeded';
  const result = await finish(order.id, paid ? 'paid' : 'failed', payment.id);
  if (paid) await clearCart(user.sub, authorization);
  return result;
}
