const PRODUCT_SERVICE_URL =
  process.env.PRODUCT_SERVICE_URL || 'http://product-service:3002';
export async function fetchProductById(productId: number) {
  const res = await fetch(`${PRODUCT_SERVICE_URL}/api/products/${productId}`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok)
    throw Object.assign(new Error('Product unavailable'), {
      status: res.status,
    });
  return res.json();
}
