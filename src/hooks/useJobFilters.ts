import { useState, useMemo } from 'react';
import type { Job, SortKey, WorkType } from '../types';

const STATUS_ORDER: Record<string, number> = {
  offer: 0, interviewing: 1, applied: 2, saved: 3, ghosted: 4, rejected: 5,
};

export function useJobFilters(jobs: Job[], statusOverride: string) {
  const [type,   setType]   = useState<WorkType | ''>('');
  const [search, setSearch] = useState('');
  const [sort,   setSort]   = useState<SortKey>('date-desc');

  const filtered = useMemo(() => {
    let result = [...jobs];

    if (statusOverride) {
      result = result.filter(j => j.status === statusOverride);
    }
    if (type) {
      result = result.filter(j => j.workType === type);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(j =>
        j.company.toLowerCase().includes(q) ||
        j.role.toLowerCase().includes(q) ||
        j.notes.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case 'date-asc':
        result.sort((a, b) => a.createdAt < b.createdAt ? -1 : 1);
        break;
      case 'company':
        result.sort((a, b) => a.company.localeCompare(b.company));
        break;
      case 'status':
        result.sort((a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9));
        break;
      default: // date-desc
        result.sort((a, b) => a.createdAt > b.createdAt ? -1 : 1);
    }

    return result;
  }, [jobs, statusOverride, type, search, sort]);

  return { filtered, type, setType, search, setSearch, sort, setSort };
}
