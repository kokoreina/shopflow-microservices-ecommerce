import { Router } from 'express';
import { auth } from '../middleware/auth';
import { checkout } from '../services/orderService';
import { list } from '../repositories/orderRepository';
const router = Router();
router.get('/api/orders', auth, async (req, res) => {
  res.json(await list(res.locals.user));
});
router.post('/api/orders', auth, async (req, res) => {
  const order = await checkout(res.locals.user, req.headers.authorization!);
  if (!order)
    return void res.status(409).json({ detail: 'Empty or outdated cart' });
  res.status(order.status === 'paid' ? 201 : 402).json(order);
});
export default router;
