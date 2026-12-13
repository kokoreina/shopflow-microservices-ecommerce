import { pool } from '../db/connection';
import { randomUUID } from 'node:crypto';
import type { Cart, User } from '../utils/types';
export async function create(user: User, cart: Cart) {
  return (
    await pool.query(
      "INSERT INTO orders(id,user_id,email,items,total,coupon,status) VALUES ($1,$2,$3,$4,$5,$6,'pending') RETURNING *",
      [
        randomUUID(),
        user.sub,
        user.email,
        JSON.stringify(cart.items),
        cart.total,
        cart.coupon,
      ],
    )
  ).rows[0];
}
export async function finish(id: string, status: string, paymentId?: string) {
  return (
    await pool.query(
      'UPDATE orders SET status=$2,payment_id=$3 WHERE id=$1 RETURNING *',
      [id, status, paymentId],
    )
  ).rows[0];
}
export async function list(user: User) {
  return (
    await pool.query(
      "SELECT * FROM orders WHERE user_id=$1 OR $2='admin' ORDER BY created_at DESC LIMIT 100",
      [user.sub, user.role],
    )
  ).rows;
}
