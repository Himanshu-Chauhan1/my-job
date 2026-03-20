import { STATUS_META } from '../config/dashboard.config';
import type { StatusKey } from '../types';

export function statusLabel(s: StatusKey): string {
  return STATUS_META[s]?.label ?? s;
}

export function sourceLabel(s: string): string {
  const map: Record<string, string> = {
    linkedin: 'LinkedIn', indeed: 'Indeed', naukri: 'Naukri',
    wellfound: 'Wellfound', remoteok: 'RemoteOK',
    weworkremotely: 'WWR', referral: 'Referral', other: 'Other',
  };
  return map[s] ?? s ?? '—';
}

/** Salary in LPA (Indian context) */
export function fmtSalaryLPA(min: number | null, max: number | null): string | null {
  if (!min && !max) { return null; }
  const fmt = (v: number) => v >= 100 ? `${(v / 100).toFixed(1)}Cr` : `${v}L`;
  if (min && max) { return `${fmt(min)}–${fmt(max)} LPA`; }
  return min ? `${fmt(min)}+ LPA` : null;
}

/** Salary in USD annually (RemoteOK context) */
export function fmtSalaryUSD(min: number, max: number): string | null {
  if (!min && !max) { return null; }
  const fmt = (v: number) => `$${Math.round(v / 1000)}k`;
  if (min && max) { return `${fmt(min)}–${fmt(max)}/yr`; }
  return min ? `${fmt(min)}+/yr` : null;
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function truncate(str: string, max = 160): string {
  if (!str) { return ''; }
  const plain = str.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}
