import { products } from '../repositories/productRepository';
import { formatCurrency } from '../utils/pricing';
export const priceLabel = (unitPrice: number) => formatCurrency(unitPrice);
export async function list(id?: number) {
  return (await products(id)).map((p) => ({
    ...p,
    label: priceLabel(p.unitPrice),
  }));
}
