import { pool } from '../db/connection';
import { calculateDiscountedPrice } from '../utils/pricing';
export async function products(id?: number) {
  const { rows } = await pool.query(
    'SELECT * FROM products WHERE ($1::int IS NULL OR id=$1) ORDER BY id',
    [id],
  );
  return rows.map((p) => ({
    ...p,
    unitPrice: calculateDiscountedPrice(p.price, p.discount),
  }));
}
export async function updateStock(id: number, stock: number) {
  return (
    await pool.query('UPDATE products SET stock=$2 WHERE id=$1', [id, stock])
  ).rowCount;
}
