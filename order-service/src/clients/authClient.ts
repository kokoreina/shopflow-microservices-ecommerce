import type { User } from '../utils/types';
const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL || 'http://auth-service:8001';
export async function verify(authorization: string): Promise<User | null> {
  const res = await fetch(`${AUTH_SERVICE_URL}/api/auth/verify`, {
    method: 'POST',
    headers: { authorization },
    signal: AbortSignal.timeout(5000),
  });
  return res.ok ? res.json() : null;
}
