import { STATUS_META } from '../../config/dashboard.config';
import type { StatusKey } from '../../types';

interface Props { status: StatusKey; }

const BADGE_CLASSES: Record<StatusKey, string> = {
  saved:        'bg-violet-100  text-violet-700  dark:bg-violet-900/30  dark:text-violet-400',
  applied:      'bg-blue-100    text-blue-700    dark:bg-blue-900/30    dark:text-blue-400',
  interviewing: 'bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-500',
  offer:        'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  rejected:     'bg-red-100     text-red-700     dark:bg-red-900/30     dark:text-red-400',
  ghosted:      'bg-slate-100   text-slate-600   dark:bg-slate-800      dark:text-slate-400',
};

export function StatusBadge({ status }: Props) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${BADGE_CLASSES[status]}`}>
      {STATUS_META[status]?.label ?? status}
    </span>
  );
}
