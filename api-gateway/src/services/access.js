export function publicPath(method, path) {
  return (
    (method === 'GET' && /^\/api\/products(\/\d+)?$/.test(path)) ||
    (method === 'POST' &&
      ['/api/auth/register', '/api/auth/login'].includes(path))
  );
}
