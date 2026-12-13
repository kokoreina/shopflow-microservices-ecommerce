import { list } from './productService';
import { updateStock } from '../repositories/productRepository';
export async function setStock(id: number, stock: number) {
  if (await updateStock(id, stock)) return (await list(id))[0];
}
