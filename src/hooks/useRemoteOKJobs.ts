import { useState, useEffect } from 'react';
import { CACHE_KEY, CACHE_TS, CACHE_TTL } from '../config/dashboard.config';
import type { RemoteOKJob } from '../types';

const API_URL = 'https://remoteok.com/api?tags=node,backend,typescript';

function loadCache(): RemoteOKJob[] | null {
  try {
    const ts = parseInt(sessionStorage.getItem(CACHE_TS) ?? '0', 10);
    if (Date.now() - ts < CACHE_TTL) {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) { return JSON.parse(raw) as RemoteOKJob[]; }
    }
  } catch { /* ignore */ }
  return null;
}

function storeCache(jobs: RemoteOKJob[]): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(jobs));
    sessionStorage.setItem(CACHE_TS, String(Date.now()));
  } catch { /* ignore quota errors */ }
}

export function useRemoteOKJobs() {
  const [jobs, setJobs]       = useState<RemoteOKJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchJobs() {
      const cached = loadCache();
      if (cached) {
        setJobs(cached);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(API_URL);
        if (!res.ok) { throw new Error(`HTTP ${res.status}`); }
        const raw = (await res.json()) as unknown[];
        // Index 0 is always the legal notice object (has 'legal' key, not 'id')
        const parsed = (raw.slice(1) as RemoteOKJob[]).filter(item => !!item.id);
        storeCache(parsed);
        if (!cancelled) { setJobs(parsed); setError(null); }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch live jobs');
        }
      } finally {
        if (!cancelled) { setLoading(false); }
      }
    }

    fetchJobs();
    return () => { cancelled = true; };
  }, []);

  return { jobs, loading, error };
}
