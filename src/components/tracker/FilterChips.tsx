interface Option { label: string; value: string; }

interface Props {
  options:   Option[];
  value:     string;
  onChange:  (v: string) => void;
  label?:    string;
}

export function FilterChips({ options, value, onChange, label }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 whitespace-nowrap">
          {label}
        </span>
      )}
      <div className="flex gap-1 flex-wrap">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange(value === opt.value ? '' : opt.value)}
            className={[
              'px-2.5 py-1 rounded-full border text-xs font-medium transition-colors whitespace-nowrap',
              value === opt.value
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-300 dark:hover:border-indigo-600',
            ].join(' ')}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
