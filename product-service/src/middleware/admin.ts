import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';
export const admin: RequestHandler = (req, res, next) => {
  try {
    const claims = jwt.verify(
      req.headers.authorization?.split(' ')[1] || '',
      process.env.JWT_SECRET!,
      { algorithms: ['HS256'] },
    );
    if (typeof claims === 'object' && claims.role === 'admin') return next();
  } catch {
    res.sendStatus(401);
    return;
  }
  res.sendStatus(403);
};
