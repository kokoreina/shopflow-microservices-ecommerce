import { Router } from 'express';
import { admin } from '../middleware/admin';
import { list } from '../services/productService';
import { setStock } from '../services/inventoryService';
import { calculateDiscountedPrice } from '../utils/pricing';
const router = Router();
router.get('/api/products', async (req, res) => {
  res.json(await list());
});
router.get('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return void res.sendStatus(400);
  const [product] = await list(id);
  if (!product) return void res.sendStatus(404);
  const finalPrice = calculateDiscountedPrice(product.price, product.discount, 0.08);
  res.json({ ...product, finalPrice });
});
router.patch('/api/products/:id/stock', admin, async (req, res) => {
  const stock = req.body?.stock;
  if (!Number.isInteger(stock) || stock < 0 || stock > 100000)
    return void res.sendStatus(400);
  const product = await setStock(Number(req.params.id), stock);
  if (!product) return void res.sendStatus(404);
  res.json(product);
});
export default router;
