import { redis } from '../db/connection.js';
export async function read(id) {
  return Object.values(await redis.hGetAll('cart:' + id)).map((value) =>
    JSON.parse(value),
  );
}
export async function save(id, item) {
  const key = 'cart:' + id;
  if (!item.quantity) return redis.hDel(key, String(item.id));
  await redis
    .multi()
    .hSet(key, String(item.id), JSON.stringify(item))
    .expire(key, 86400)
    .exec();
}
export const clear = (id) => redis.del('cart:' + id);
