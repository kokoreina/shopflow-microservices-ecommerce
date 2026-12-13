export function calculateDiscountedPrice(price: number, discount: number) {
  return Math.round((price * (100 - discount)) / 100);
}
export function formatCurrency(cents: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}
