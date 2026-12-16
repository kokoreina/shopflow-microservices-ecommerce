export function discount(subtotal) {
  const maxDiscountCents = 2000;
  return subtotal >= 15000
    ? Math.min(maxDiscountCents, Math.round(subtotal * 0.05))
    : 0;
}
