import { useState, useEffect } from 'react';
import type { LiveJob, LiveJobSource } from '../types';

const REMOTEOK_URL  = 'https://remoteok.com/api?tags=node,backend,typescript';
const REMOTIVE_URL  = 'https://remotive.com/api/remote-jobs?category=software-dev&search=node&limit=100';
const ARBEITNOW_URL = 'https://arbeitnow.com/api/job-board-api';
const WWR_URL       = `${import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}/api/live-jobs/wwr`;

const CACHE_KEY = 'livejobs_v2_cache';
const CACHE_TS  = 'livejobs_v2_ts';
const CACHE_TTL = 5 * 60 * 1000;

const NON_LATIN = /[\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF\u0600-\u06FF]/;
function isEnglish(t: string) { return !NON_LATIN.test(t); }

// Skills used to filter Arbeitnow (which returns all categories)
const BACKEND_TAGS = new Set([
  'node', 'nodejs', 'node.js', 'typescript', 'javascript', 'express',
  'backend', 'api', 'rest', 'graphql', 'postgresql', 'mongodb',
  'python', 'ruby', 'rails', 'golang', 'go', 'java', 'kotlin', 'php',
  'redis', 'aws', 'docker', 'kubernetes', 'microservices', 'prisma',
]);

function isBackendJob(tags: string[], title: string): boolean {
  const lower = (tags.join(' ') + ' ' + title).toLowerCase();
  for (const kw of BACKEND_TAGS) {
    if (lower.includes(kw)) { return true; }
  }
  return false;
}

// ── RemoteOK ──────────────────────────────────────────────────────────────────
interface RawROK {
  id: string | number; company: string; company_logo: string; logo: string;
  position: string; tags: string[]; url: string; apply_url: string | null;
  salary_min: number; salary_max: number; location: string; epoch: number; date: string;
}

async function fetchRemoteOK(): Promise<LiveJob[]> {
  const res  = await fetch(REMOTEOK_URL);
  if (!res.ok) { throw new Error(`RemoteOK ${res.status}`); }
  const raw  = (await res.json()) as unknown[];
  return (raw.slice(1) as RawROK[])
    .filter(j => !!j.id && isEnglish(j.position) && isEnglish(j.company))
    .map(j => ({
      id: `rok-${j.id}`, source: 'remoteok' as const,
      company: j.company, logo: j.logo || j.company_logo || '',
      title: j.position, tags: Array.isArray(j.tags) ? j.tags : [],
      url: j.apply_url || j.url,
      postedAt: j.epoch ? new Date(j.epoch * 1000).toISOString() : j.date,
      salaryMin: j.salary_min || 0, salaryMax: j.salary_max || 0,
      location: j.location || 'Remote',
    }));
}

// ── Remotive ──────────────────────────────────────────────────────────────────
interface RawRemotive {
  id: number; url: string; title: string; company_name: string;
  company_logo: string; tags: string[]; publication_date: string;
  candidate_required_location: string; salary: string;
}
interface RemotiveRes { jobs: RawRemotive[]; }

function parseSalary(s: string) {
  const nums = s?.match(/\d[\d,]*/g)?.map(n => parseInt(n.replace(/,/g, ''), 10)) ?? [];
  return { min: nums[0] ?? 0, max: nums[1] ?? nums[0] ?? 0 };
}

async function fetchRemotive(): Promise<LiveJob[]> {
  const res  = await fetch(REMOTIVE_URL);
  if (!res.ok) { throw new Error(`Remotive ${res.status}`); }
  const data = (await res.json()) as RemotiveRes;
  return (data.jobs ?? [])
    .filter(j => isEnglish(j.title) && isEnglish(j.company_name))
    .map(j => {
      const sal = parseSalary(j.salary);
      return {
        id: `rem-${j.id}`, source: 'remotive' as const,
        company: j.company_name, logo: j.company_logo || '',
        title: j.title, tags: Array.isArray(j.tags) ? j.tags : [],
        url: j.url, postedAt: j.publication_date,
        salaryMin: sal.min, salaryMax: sal.max,
        location: j.candidate_required_location || 'Remote',
      };
    });
}

// ── Arbeitnow ─────────────────────────────────────────────────────────────────
interface RawArbeit {
  slug: string; company_name: string; title: string; tags: string[];
  url: string; remote: boolean; location: string; created_at: number;
}
interface ArbeitnowRes { data: RawArbeit[]; }

async function fetchArbeitnow(): Promise<LiveJob[]> {
  const res  = await fetch(ARBEITNOW_URL);
  if (!res.ok) { throw new Error(`Arbeitnow ${res.status}`); }
  const data = (await res.json()) as ArbeitnowRes;
  return (data.data ?? [])
    .filter(j => isEnglish(j.title) && isEnglish(j.company_name) && isBackendJob(j.tags, j.title))
    .map(j => ({
      id: `arb-${j.slug}`, source: 'arbeitnow' as const,
      company: j.company_name, logo: '',
      title: j.title, tags: j.tags ?? [],
      url: j.url,
      postedAt: j.created_at ? new Date(j.created_at * 1000).toISOString() : new Date().toISOString(),
      salaryMin: 0, salaryMax: 0,
      location: j.remote ? 'Remote' : (j.location || 'Remote'),
    }));
}

// ── We Work Remotely (via backend proxy) ─────────────────────────────────────
async function fetchWwr(): Promise<LiveJob[]> {
  const res = await fetch(WWR_URL);
  if (!res.ok) { throw new Error(`WWR ${res.status}`); }
  return res.json() as Promise<LiveJob[]>;
}

// ── Cache ─────────────────────────────────────────────────────────────────────
function loadCache(): LiveJob[] | null {
  try {
    const ts = parseInt(sessionStorage.getItem(CACHE_TS) ?? '0', 10);
    if (Date.now() - ts < CACHE_TTL) {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) { return JSON.parse(raw) as LiveJob[]; }
    }
  } catch { /* ignore */ }
  return null;
}

function storeCache(jobs: LiveJob[]): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(jobs));
    sessionStorage.setItem(CACHE_TS, String(Date.now()));
  } catch { /* ignore quota */ }
}

// ── Hook ──────────────────────────────────────────────────────────────────────
export type SourceErrors = Partial<Record<LiveJobSource, string>>;

export interface LiveJobsState {
  jobs:    LiveJob[];
  loading: boolean;
  errors:  SourceErrors;
  counts:  Record<LiveJobSource, number>;
}

export function useLiveJobs(): LiveJobsState {
  const [jobs,    setJobs]    = useState<LiveJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors,  setErrors]  = useState<SourceErrors>({});
  const [counts,  setCounts]  = useState<Record<LiveJobSource, number>>({ remoteok: 0, remotive: 0, arbeitnow: 0, wwr: 0 });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const cached = loadCache();
      if (cached) {
        setJobs(cached);
        setCounts({
          remoteok:  cached.filter(j => j.source === 'remoteok').length,
          remotive:  cached.filter(j => j.source === 'remotive').length,
          arbeitnow: cached.filter(j => j.source === 'arbeitnow').length,
          wwr:       cached.filter(j => j.source === 'wwr').length,
        });
        setLoading(false);
        return;
      }

      const [rok, rem, arb, wwr] = await Promise.allSettled([
        fetchRemoteOK(), fetchRemotive(), fetchArbeitnow(), fetchWwr(),
      ]);

      if (cancelled) { return; }

      const errs: SourceErrors = {};
      const resolved: LiveJob[][] = [[], [], [], []];
      const sources: LiveJobSource[] = ['remoteok', 'remotive', 'arbeitnow', 'wwr'];

      [rok, rem, arb, wwr].forEach((r, i) => {
        if (r.status === 'fulfilled') { resolved[i] = r.value; }
        else { errs[sources[i]] = (r.reason as Error).message; }
      });

      const combined = resolved.flat();
      storeCache(combined);
      setJobs(combined);
      setCounts({
        remoteok:  resolved[0].length,
        remotive:  resolved[1].length,
        arbeitnow: resolved[2].length,
        wwr:       resolved[3].length,
      });
      setErrors(errs);
      setLoading(false);
    }

    void load();
    return () => { cancelled = true; };
  }, []);

  return { jobs, loading, errors, counts };
}
