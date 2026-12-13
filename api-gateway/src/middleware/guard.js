import { publicPath } from '../services/access.js';
import { bearer } from '../utils/token.js';
export function guard(req, res, next) {
  delete req.headers['x-service-key'];
  if (req.path.startsWith('/api/payments/') && req.method !== 'GET')
    return res.sendStatus(403);
  if (!publicPath(req.method, req.path) && !bearer(req.headers.authorization))
    return res.sendStatus(401);
  next();
}
