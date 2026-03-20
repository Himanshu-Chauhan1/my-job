import type { BoardTab } from '../../types';

interface Props { active: BoardTab; onChange: (t: BoardTab) => void; }

const TABS: { value: BoardTab; label: string }[] = [
  { value: 'all',    label: 'All'    },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
];

export function BoardTypeTabs({ active, onChange }: Props) {
  return (
    <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
      {TABS.map(tab => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={[
            'px-3 py-1 rounded-md text-sm font-medium transition-colors',
            active === tab.value
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200',
          ].join(' ')}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
