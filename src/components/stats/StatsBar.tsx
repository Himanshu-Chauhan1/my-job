import { StatCard } from './StatCard';
import { isWithinDays } from '../../utils/dateUtils';
import type { Job, StatusKey } from '../../types';

interface Props {
  jobs:           Job[];
  activeStatus:   string;
  onStatusClick:  (s: StatusKey) => void;
}

export function StatsBar({ jobs, activeStatus, onStatusClick }: Props) {
  const counts = { saved: 0, applied: 0, interviewing: 0, offer: 0, rejected: 0 };
  let thisWeek = 0;

  for (const j of jobs) {
    if (j.status in counts) { counts[j.status as keyof typeof counts]++; }
    if (j.appliedDate && isWithinDays(j.appliedDate, 7)) { thisWeek++; }
  }

  const totalResponded = counts.interviewing + counts.offer;
  const totalApplied   = counts.applied + counts.interviewing + counts.offer + counts.rejected;
  const responseRate   = totalApplied > 0
    ? `${Math.round((totalResponded / totalApplied) * 100)}%` : '—';

  return (
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
      {(Object.entries(counts) as [StatusKey, number][]).map(([key, val]) => (
        <StatCard
          key={key}
          label={key.charAt(0).toUpperCase() + key.slice(1)}
          value={val}
          active={activeStatus === key}
          onClick={() => onStatusClick(key)}
        />
      ))}
      <StatCard label="This Week" value={thisWeek} />
      <StatCard label="Response Rate" value={responseRate} accent="text-emerald-600 dark:text-emerald-400" />
    </div>
  );
}
