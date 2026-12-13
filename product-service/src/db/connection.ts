import pg from 'pg';
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export async function init() {
  await pool.query(`CREATE TABLE IF NOT EXISTS products(id integer PRIMARY KEY,name text,price integer,discount integer,stock integer);
INSERT INTO products VALUES (1,'Studio headphones',12900,10,20),(2,'Pocket speaker',6900,0,14),(3,'Analog radio',8900,5,8) ON CONFLICT DO NOTHING`);
}
