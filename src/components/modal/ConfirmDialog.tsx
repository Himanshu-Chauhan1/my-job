import { ModalOverlay } from './ModalOverlay';

interface Props {
  open:      boolean;
  message:   string;
  onConfirm: () => void;
  onCancel:  () => void;
}

export function ConfirmDialog({ open, message, onConfirm, onCancel }: Props) {
  return (
    <ModalOverlay open={open} onClose={onCancel}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-slide-up">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">Confirm</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{message}</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}
