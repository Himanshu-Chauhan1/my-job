interface Props {
  label:    string;
  value:    string | number;
  active?:  boolean;
  onClick?: () => void;
  accent?:  string;
}

export function StatCard({ label, value, active, onClick, accent }: Props) {
  const interactive = !!onClick;
  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { onClick?.(); } } : undefined}
      className={[
        'rounded-xl border p-4 text-center transition-all select-none',
        interactive ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md' : '',
        active
          ? 'border-indigo-400 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/40'
          : 'border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900',
      ].join(' ')}
    >
      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1">
        {label}
      </span>
      <span className={`block text-2xl font-extrabold ${accent ?? 'text-slate-800 dark:text-slate-100'}`}>
        {value}
      </span>
    </div>
  );
}
