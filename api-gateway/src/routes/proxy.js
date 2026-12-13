import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { guard } from '../middleware/guard.js';
import { trace } from '../services/request.js';
const router = Router();
router.use(trace, guard);
router.use(
  createProxyMiddleware({
    pathFilter: '/api/auth/',
    target: process.env.AUTH_SERVICE_URL || 'http://auth-service:8001',
  }),
);
router.use(
  createProxyMiddleware({
    pathFilter: '/api/products',
    target: process.env.PRODUCT_SERVICE_URL || 'http://product-service:3002',
  }),
);
router.use(
  createProxyMiddleware({
    pathFilter: '/api/cart/',
    target: process.env.CART_SERVICE_URL || 'http://cart-service:3003',
  }),
);
router.use(
  createProxyMiddleware({
    pathFilter: '/api/orders',
    target: process.env.ORDER_SERVICE_URL || 'http://order-service:3004',
  }),
);
router.use(
  createProxyMiddleware({
    pathFilter: '/api/payments/',
    target: process.env.PAYMENT_SERVICE_URL || 'http://payment-service:8005',
  }),
);
export default router;
