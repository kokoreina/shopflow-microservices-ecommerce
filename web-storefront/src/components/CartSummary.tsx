import React from 'react';
import type { Cart } from '../api/store';
import { money } from '../utils/money';
export function CartSummary({
  cart,
  remove,
}: {
  cart: Cart;
  remove: (id: number) => void;
}) {
  return (
    <>
      {cart.items.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity} ·{' '}
          {money(item.unitPrice * item.quantity)}{' '}
          <button onClick={() => remove(item.id)}>Xóa</button>
        </p>
      ))}
      {cart.savings > 0 && <p>AUTO5 −{money(cart.savings)}</p>}
      <h3>Tổng {money(cart.total)}</h3>
    </>
  );
}
