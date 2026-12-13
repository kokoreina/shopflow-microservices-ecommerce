import { Router } from 'express';
import { cart, setItem } from '../services/cartService.js';
import { clear } from '../repositories/cartRepository.js';
import { owner } from '../middleware/owner.js';
const router = Router();
router.get('/api/cart/:userId', owner, async (req, res) =>
  res.json(await cart(req.params.userId)),
);
router.put('/api/cart/:userId', owner, async (req, res) => {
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
