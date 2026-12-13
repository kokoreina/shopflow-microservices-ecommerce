import type { Item } from './types';
export function available(item: Item, p: { stock: number; unitPrice: number }) {
  return (
    item.quantity > 0 &&
    item.quantity <= p.stock &&
    item.unitPrice === p.unitPrice
  );
}
