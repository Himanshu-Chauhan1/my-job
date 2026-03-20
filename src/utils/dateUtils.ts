export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDays(dateStr: string, n: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function daysDiff(dateStr: string | null): number | null {
  if (!dateStr) { return null; }
  const d = new Date(`${dateStr}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - now.getTime()) / 86_400_000);
}

export function isWithinDays(dateStr: string | null, days: number): boolean {
  if (!dateStr) { return false; }
  return new Date(dateStr).getTime() >= Date.now() - days * 86_400_000;
}

export function fmtDate(d: string | null): string {
  if (!d) { return '—'; }
  return new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: '2-digit',
  });
}

export function fmtEpoch(epoch: number): string {
  if (!epoch) { return '—'; }
  return new Date(epoch * 1000).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: '2-digit',
  });
}
