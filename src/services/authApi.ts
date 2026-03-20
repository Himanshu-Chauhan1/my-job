import type { LoginRequest, LoginResponse } from '../types';

const AUTH_BASE = `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}/api/auth`;

export async function loginApi(payload: LoginRequest): Promise<LoginResponse> {
  const res = await fetch(`${AUTH_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(body.error ?? 'Login failed');
  }

  return res.json() as Promise<LoginResponse>;
}
