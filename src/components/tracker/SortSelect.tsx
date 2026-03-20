import type { SortKey } from '../../types';

interface Props { value: SortKey; onChange: (v: SortKey) => void; }

const OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'date-desc', label: 'Newest first'  },
  { value: 'date-asc',  label: 'Oldest first'  },
  { value: 'company',   label: 'Company A→Z'   },
  { value: 'status',    label: 'By status'      },
];

export function SortSelect({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value as SortKey)}
      aria-label="Sort jobs"
      className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-2.5 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
