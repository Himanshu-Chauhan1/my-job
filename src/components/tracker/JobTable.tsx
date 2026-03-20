import { JobRow } from './JobRow';
import { EmptyState } from './EmptyState';
import type { Job, StatusKey } from '../../types';

interface Props {
  jobs:           Job[];
  pendingIds:     Set<string>;
  onAdd:          () => void;
  onEdit:         (j: Job) => void;
  onDelete:       (id: string) => void;
  onStatusChange: (id: string, s: StatusKey) => void;
}

export function JobTable({ jobs, pendingIds, onAdd, onEdit, onDelete, onStatusChange }: Props) {
  if (jobs.length === 0) {
    return <EmptyState onAdd={onAdd} />;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/60">
      <table className="w-full text-left">
        <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700/60">
          <tr>
            {['Company', 'Role', 'Type', 'Location', 'Status', 'Applied', 'Follow-up', 'Source', ''].map(h => (
              <th key={h} className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {jobs.map(job => (
            <JobRow
              key={job.id}
              job={job}
              isPending={pendingIds.has(job.id)}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
