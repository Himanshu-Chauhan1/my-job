import { ApiError, getApiToken } from './jobApi';
import type { ProfileData, ProfileUpdate, ResumeInfo } from '../types';

const BASE = `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}/api/profile`;

function authHeaders(): Record<string, string> {
  const token = getApiToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers({ ...authHeaders(), ...(init?.headers as Record<string, string> | undefined) });
  if (init?.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...init, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string };
    throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`);
  }
  if (res.status === 204) { return null as T; }
  return res.json() as Promise<T>;
}

export const profileApi = {
  get: () =>
    request<ProfileData>(BASE),

  update: (data: ProfileUpdate) =>
    request<{ profile: ProfileData['profile'] }>(BASE, { method: 'PUT', body: JSON.stringify(data) }),

  uploadResume: (file: File) => {
    const form = new FormData();
    form.append('resume', file);
    return request<ResumeInfo>(`${BASE}/resume`, { method: 'POST', body: form });
  },

  downloadResume: async (): Promise<{ blob: Blob; filename: string }> => {
    const token = getApiToken();
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(`${BASE}/resume/download`, { headers });
    if (!res.ok) {
      const body = await res.json().catch(() => ({})) as { error?: string };
      throw new ApiError(res.status, body.error ?? `HTTP ${res.status}`);
    }
    const disposition = res.headers.get('Content-Disposition') ?? '';
    const match = /filename="([^"]+)"/.exec(disposition);
    const filename = match?.[1] ?? 'resume';
    const blob = await res.blob();
    return { blob, filename };
  },

  deleteResume: () =>
    request<null>(`${BASE}/resume`, { method: 'DELETE' }),
};
