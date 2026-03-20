import { useState } from 'react';
import type { Job, JobFormData, StatusKey, WorkType } from '../../types';
import { STATUSES } from '../../config/dashboard.config';
import { today } from '../../utils/dateUtils';

interface Props {
  initialData?: Job | null;
  onSubmit:     (data: JobFormData) => Promise<void>;
  onCancel:     () => void;
}

const SOURCES = ['linkedin', 'indeed', 'naukri', 'wellfound', 'remoteok', 'weworkremotely', 'referral', 'other'];

const inputCls = 'w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400';
const labelCls = 'block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1';

export function JobForm({ initialData, onSubmit, onCancel }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    const company = (fd.get('company') as string).trim();
    const role    = (fd.get('role')    as string).trim();
    if (!company || !role) { return; }

    const salaryMinRaw = fd.get('salaryMin') as string;
    const salaryMaxRaw = fd.get('salaryMax') as string;

    const data: JobFormData = {
      company,
      role,
      workType:    (fd.get('workType')    as WorkType)  || 'remote',
      location:    (fd.get('location')    as string).trim(),
      status:      (fd.get('status')      as StatusKey) || 'saved',
      source:      (fd.get('source')      as string)    || '',
      salaryMin:   salaryMinRaw  ? parseFloat(salaryMinRaw)  : null,
      salaryMax:   salaryMaxRaw  ? parseFloat(salaryMaxRaw)  : null,
      appliedDate: (fd.get('appliedDate')  as string)   || null,
      followUpDate:(fd.get('followUpDate') as string)   || null,
      jobUrl:      (fd.get('jobUrl')       as string).trim(),
      notes:       (fd.get('notes')        as string).trim(),
    };

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  const d = initialData;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="mb-3 px-3 py-2 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} htmlFor="company">Company <span className="text-red-500">*</span></label>
          <input id="company" name="company" required defaultValue={d?.company ?? ''} placeholder="e.g. Razorpay" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="role">Role <span className="text-red-500">*</span></label>
          <input id="role" name="role" required defaultValue={d?.role ?? ''} placeholder="e.g. Backend Engineer" className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} htmlFor="workType">Work Type</label>
          <select id="workType" name="workType" defaultValue={d?.workType ?? 'remote'} className={inputCls}>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="location">Location</label>
          <input id="location" name="location" defaultValue={d?.location ?? ''} placeholder="e.g. Delhi / Remote" className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={d?.status ?? 'saved'} className={inputCls}>
            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="source">Source</label>
          <select id="source" name="source" defaultValue={d?.source ?? ''} className={inputCls}>
            <option value="">— select —</option>
            {SOURCES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} htmlFor="salaryMin">Salary Min (LPA)</label>
          <input id="salaryMin" name="salaryMin" type="number" min="0" step="0.5" defaultValue={d?.salaryMin ?? ''} placeholder="e.g. 20" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="salaryMax">Salary Max (LPA)</label>
          <input id="salaryMax" name="salaryMax" type="number" min="0" step="0.5" defaultValue={d?.salaryMax ?? ''} placeholder="e.g. 35" className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className={labelCls} htmlFor="appliedDate">Applied Date</label>
          <input id="appliedDate" name="appliedDate" type="date" defaultValue={d?.appliedDate ?? ''} max={today()} className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="followUpDate">Follow-up Date</label>
          <input id="followUpDate" name="followUpDate" type="date" defaultValue={d?.followUpDate ?? ''} className={inputCls} />
        </div>
      </div>

      <div className="mb-3">
        <label className={labelCls} htmlFor="jobUrl">Job URL</label>
        <input id="jobUrl" name="jobUrl" type="url" defaultValue={d?.jobUrl ?? ''} placeholder="https://…" className={inputCls} />
      </div>

      <div className="mb-5">
        <label className={labelCls} htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" rows={3} defaultValue={d?.notes ?? ''} placeholder="Recruiter name, JD notes, referral info…" className={`${inputCls} resize-y min-h-[72px]`} />
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
        <button type="button" onClick={onCancel} disabled={submitting} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 flex items-center gap-2">
          {submitting && (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
          {submitting ? 'Saving…' : (initialData ? 'Save Changes' : 'Save Job')}
        </button>
      </div>
    </form>
  );
}
