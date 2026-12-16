import React from 'react';
import { CartSummary } from '../components/CartSummary';
import type { Cart } from '../api/store';
export function CheckoutPage({
  cart,
  remove,
  pay,
}: {
  cart: Cart;
  remove: (id: number) => void;
  pay: () => void;
}) {
  return (
    <aside>
      <h2>Giỏ hàng</h2>
      <p>Đây là giao dịch thử nghiệm. Bạn sẽ không bị trừ tiền.</p>
      <CartSummary cart={cart} remove={remove} />
      <button disabled={!cart.total} onClick={pay}>
        Thanh toán thử
      </button>
    </aside>
  );
}
