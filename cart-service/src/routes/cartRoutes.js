import { Router } from 'express';
import { cart, setItem } from '../services/cartService.js';
import { clear } from '../repositories/cartRepository.js';
import { owner } from '../middleware/owner.js';
const router = Router();
router.get('/api/cart/:userId', owner, async (req, res) =>
  res.json(await cart(req.params.userId)),
);
/** Set the quantity of a cart item, or remove it when the quantity is zero. */
router.put('/api/cart/:userId', owner, async (req, res) => {
  console.log('[cart-service] cart route invoked', req.method);
  const { id, quantity } = req.body || {};
  if (
    !Number.isInteger(id) ||
    id < 1 ||
    !Number.isInteger(quantity) ||
    quantity < 0
  )
    return res.sendStatus(400);
  res.json(await setItem(req.params.userId, id, quantity));
});
router.delete('/api/cart/:userId', owner, async (req, res) => {
  await clear(req.params.userId);
  res.sendStatus(204);
});
export default router;
