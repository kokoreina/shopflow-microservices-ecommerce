import { randomUUID } from 'node:crypto';
export function trace(req, res, next) {
  const id = randomUUID();
  req.headers['x-request-id'] = id;
  res.set('X-Request-Id', id);
  res.on('finish', () => console.log(id, req.method, req.path, res.statusCode));
  next();
}
