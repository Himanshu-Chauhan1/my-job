import type { Job } from '../types';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a   = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportJSON(jobs: Job[]): void {
  const blob = new Blob([JSON.stringify(jobs, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `jobs-${new Date().toISOString().slice(0, 10)}.json`);
}

export function exportCSV(jobs: Job[]): void {
  const cols: (keyof Job)[] = [
    'company', 'role', 'workType', 'location', 'status',
    'appliedDate', 'followUpDate', 'source', 'salaryMin', 'salaryMax',
    'jobUrl', 'notes',
  ];
  const header = cols.join(',');
  const rows = jobs.map(j =>
    cols.map(k => {
      const v = j[k] === null || j[k] === undefined ? '' : String(j[k]);
      return v.includes(',') || v.includes('"') || v.includes('\n')
        ? `"${v.replace(/"/g, '""')}"` : v;
    }).join(',')
  );
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' });
  triggerDownload(blob, `jobs-${new Date().toISOString().slice(0, 10)}.csv`);
}
