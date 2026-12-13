import { discount } from '../utils/discount.js';
import { fetchProductById } from '../clients/productClient.js';
import { save, read } from '../repositories/cartRepository.js';
export function summarize(items) {
  const subtotal = items.reduce((sum, p) => sum + p.quantity * p.unitPrice, 0);
  const savings = discount(subtotal);
  return {
    items,
    subtotal,
    savings,
    total: subtotal - savings,
    coupon: savings ? 'AUTO5' : null,
  };
}
export const cart = async (id) => summarize(await read(id));
export async function setItem(userId, id, quantity) {
  const p = await fetchProductById(id);
  if (quantity > p.stock)
    throw Object.assign(new Error('Insufficient stock'), { status: 409 });
  await save(userId, { id, name: p.name, unitPrice: p.unitPrice, quantity });
  return cart(userId);
}
