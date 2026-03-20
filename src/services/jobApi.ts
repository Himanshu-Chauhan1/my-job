import type { Job, JobFormData, StatusKey } from '../types';

const BASE = `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}/api/jobs`;
let authToken: string | null = null;

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function setApiToken(token: string | null): void {
  authToken = token;
}

export function getApiToken(): string | null {
  return authToken;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (authToken) {
    headers.set('Authorization', `Bearer ${authToken}`);
  }

  const res = await fetch(url, {
    headers,
    ...init,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string };
    throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`);
  }

  // 204 No Content
  if (res.status === 204) { return null as T; }
  return res.json() as Promise<T>;
}

export const jobApi = {
  getAll:      ()                                        => request<Job[]>(BASE),
  create:      (data: JobFormData)                       => request<Job>(BASE, { method: 'POST', body: JSON.stringify(data) }),
  update:      (id: string, data: Partial<JobFormData>)  => request<Job>(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  patchStatus: (id: string, status: StatusKey)           => request<Job>(`${BASE}/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  remove:      (id: string)                              => request<null>(`${BASE}/${id}`, { method: 'DELETE' }),
  import:      (jobs: Job[])                             => request<Job[]>(`${BASE}/import`, { method: 'POST', body: JSON.stringify(jobs) }),
};
