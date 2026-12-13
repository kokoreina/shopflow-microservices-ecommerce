import { verify } from '../clients/authClient';
import type { RequestHandler } from 'express';
export const auth: RequestHandler = async (req, res, next) => {
  res.locals.user = await verify(req.headers.authorization || '');
  if (!res.locals.user) return void res.sendStatus(401);
  next();
};
