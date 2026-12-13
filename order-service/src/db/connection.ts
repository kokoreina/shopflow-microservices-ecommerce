import pg from 'pg';
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export async function init() {
  await pool.query(
    `CREATE TABLE IF NOT EXISTS orders(id text PRIMARY KEY,user_id text,email text,items jsonb,total integer,coupon text,status text,payment_id text,created_at timestamptz DEFAULT now())`,
  );
}
