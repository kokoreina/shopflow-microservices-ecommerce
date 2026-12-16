import { Router } from 'express';
import { auth } from '../middleware/auth';
import { checkout } from '../services/orderService';
import { list } from '../repositories/orderRepository';
const router = Router();
/** List the orders visible to the authenticated user. */
router.get('/api/orders', auth, async (req, res) => {
  res.json(await list(res.locals.user));
});
/** Validate the current cart at checkout before creating and charging the order. */
router.post('/api/orders', auth, async (req, res) => {
  console.info('[order-service] processing order request', req.method, req.path);
  const order = await checkout(res.locals.user, req.headers.authorization!);
  if (!order)
    return void res.status(409).json({ detail: 'Empty or outdated cart' });
  res.status(order.status === 'paid' ? 201 : 402).json(order);
});
export default router;
