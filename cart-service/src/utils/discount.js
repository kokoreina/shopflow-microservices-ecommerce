export function discount(subtotal) {
  return subtotal >= 15000 ? Math.round(subtotal * 0.05) : 0;
}
