import { useJobFilters } from '../../hooks/useJobFilters';
import { FilterChips } from './FilterChips';
import { SortSelect } from './SortSelect';
import { JobTable } from './JobTable';
import { ExportImportBar } from './ExportImportBar';
import { STATUSES } from '../../config/dashboard.config';
import type { Job, StatusKey, WorkType } from '../../types';

interface Props {
  jobs:                 Job[];
  pendingIds:           Set<string>;
  statusFilter:         string;
  onStatusFilterChange: (s: string) => void;
  onAdd:                () => void;
  onEdit:               (j: Job) => void;
  onDelete:             (id: string) => void;
  onStatusChange:       (id: string, s: StatusKey) => void;
  onImport:             (jobs: Job[]) => void;
}

const STATUS_OPTIONS  = [{ label: 'All', value: '' }, ...STATUSES.map(s => ({ label: s.charAt(0).toUpperCase() + s.slice(1), value: s }))];
const WORKTYPE_OPTIONS = [
  { label: 'All',    value: '' },
  { label: 'Remote', value: 'remote' },
  { label: 'Hybrid', value: 'hybrid' },
  { label: 'Onsite', value: 'onsite' },
];

export function TrackerSection({ jobs, pendingIds, statusFilter, onStatusFilterChange, onAdd, onEdit, onDelete, onStatusChange, onImport }: Props) {
  const { filtered, type, setType, search, setSearch, sort, setSort } = useJobFilters(jobs, statusFilter);

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">
          Job Tracker
          <span className="ml-2 text-xs font-medium text-slate-400">{filtered.length} of {jobs.length}</span>
        </h2>
        <div className="flex items-center gap-2">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search role or company…"
            aria-label="Search jobs"
            className="w-48 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
          />
          <button
            onClick={onAdd}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            + Add Job
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
        <FilterChips label="Status" options={STATUS_OPTIONS}  value={statusFilter} onChange={v => onStatusFilterChange(v)} />
        <FilterChips label="Type"   options={WORKTYPE_OPTIONS} value={type}         onChange={v => setType(v as WorkType | '')} />
        <div className="flex items-center gap-2 ml-auto flex-wrap">
          <SortSelect value={sort} onChange={setSort} />
          <ExportImportBar jobs={jobs} onImport={onImport} />
        </div>
      </div>

      <JobTable
        jobs={filtered}
        pendingIds={pendingIds}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
      />
    </section>
  );
}
