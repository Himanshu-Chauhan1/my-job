interface Props { onAdd: () => void; }

export function EmptyState({ onAdd }: Props) {
  return (
    <div className="py-16 text-center">
      <p className="text-3xl mb-3">🎯</p>
      <p className="text-slate-500 dark:text-slate-400 mb-4">No jobs match your filters.</p>
      <button
        onClick={onAdd}
        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
      >
        + Add your first job
      </button>
    </div>
  );
}
