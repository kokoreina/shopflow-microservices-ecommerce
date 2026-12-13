import jwt from 'jsonwebtoken';
export function owner(req, res, next) {
  try {
    const user = jwt.verify(
      req.headers.authorization?.split(' ')[1] || '',
      process.env.JWT_SECRET,
      { algorithms: ['HS256'] },
    );
    if (user.sub !== req.params.userId) return res.sendStatus(403);
  } catch {
    return res.sendStatus(401);
  }
  next();
}
