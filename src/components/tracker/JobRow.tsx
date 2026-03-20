import { useState, useEffect } from 'react';
import { StatusBadge } from './StatusBadge';
import { fmtDate, daysDiff } from '../../utils/dateUtils';
import { fmtSalaryLPA, sourceLabel } from '../../utils/formatUtils';
import { STATUSES } from '../../config/dashboard.config';
import type { Job, StatusKey } from '../../types';

interface Props {
  job:            Job;
  isPending:      boolean;
  onEdit:         (j: Job) => void;
  onDelete:       (id: string) => void;
  onStatusChange: (id: string, s: StatusKey) => void;
}

const WORK_TYPE_CLASSES: Record<string, string> = {
  remote: 'bg-teal-100   text-teal-700   dark:bg-teal-900/30   dark:text-teal-400',
  hybrid: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  onsite: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
};

export function JobRow({ job, isPending, onEdit, onDelete, onStatusChange }: Props) {
  // Local status tracks optimistic update so the select doesn't snap back
  const [localStatus, setLocalStatus] = useState<StatusKey>(job.status);

  // Sync when parent confirms the real value from server
  useEffect(() => { setLocalStatus(job.status); }, [job.status]);

  const followDiff = daysDiff(job.followUpDate);
  const followCls  = followDiff !== null
    ? (followDiff < 0   ? 'text-red-500 dark:text-red-400 font-semibold'
      : followDiff <= 3 ? 'text-amber-500 dark:text-amber-400 font-semibold'
      : '')
    : '';

  const salary = fmtSalaryLPA(job.salaryMin, job.salaryMax);

  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as StatusKey;
    setLocalStatus(next);
    onStatusChange(job.id, next);
  }

  return (
    <tr className={`group transition-colors ${isPending ? 'opacity-60' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">
          {job.jobUrl
            ? <a href={job.jobUrl} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline">{job.company}</a>
            : job.company}
        </div>
        {salary && <div className="text-xs text-slate-400 mt-0.5">{salary}</div>}
      </td>

      <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300 max-w-[200px] truncate">
        {job.role}
      </td>

      <td className="px-4 py-3">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${WORK_TYPE_CLASSES[job.workType]}`}>
          {job.workType.charAt(0).toUpperCase() + job.workType.slice(1)}
        </span>
      </td>

      <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap hidden md:table-cell">
        {job.location || '—'}
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <StatusBadge status={localStatus} />
          <select
            value={localStatus}
            disabled={isPending}
            onChange={handleStatusChange}
            aria-label={`Status for ${job.company}`}
            className={`sr-only-select text-xs border-0 bg-transparent focus:outline-none ${isPending ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {STATUSES.map(s => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
          {isPending && (
            <svg className="w-3 h-3 animate-spin text-indigo-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
        </div>
      </td>

      <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap hidden lg:table-cell">
        {fmtDate(job.appliedDate)}
      </td>

      <td className={`px-4 py-3 text-xs whitespace-nowrap hidden lg:table-cell ${followCls || 'text-slate-500 dark:text-slate-400'}`}>
        {fmtDate(job.followUpDate)}
      </td>

      <td className="px-4 py-3 text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap hidden xl:table-cell">
        {sourceLabel(job.source)}
      </td>

      <td className="px-4 py-3 text-right">
        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(job)}
            title="Edit"
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(job.id)}
            title="Delete"
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
}
