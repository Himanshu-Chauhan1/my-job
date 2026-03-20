import { ModalOverlay } from './ModalOverlay';
import { JobForm } from './JobForm';
import type { Job, JobFormData } from '../../types';

interface Props {
  open:    boolean;
  job:     Job | null;
  onSave:  (data: JobFormData) => Promise<void>;
  onClose: () => void;
}

export function JobModal({ open, job, onSave, onClose }: Props) {
  return (
    <ModalOverlay open={open} onClose={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto animate-slide-up">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
            {job ? 'Edit Job' : 'Add Job'}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="p-5">
          <JobForm key={job?.id ?? 'new'} initialData={job} onSubmit={onSave} onCancel={onClose} />
        </div>
      </div>
    </ModalOverlay>
  );
}
