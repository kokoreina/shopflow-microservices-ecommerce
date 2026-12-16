export function calculateDiscountedPrice(
  price: number,
  discount: number,
  taxRate = 0,
) {
  return Math.round(((price * (100 - discount)) / 100) * (1 + taxRate));
}
export function formatCurrency(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}
