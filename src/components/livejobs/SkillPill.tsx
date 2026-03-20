interface Props { tag: string; matched: boolean; }

export function SkillPill({ tag, matched }: Props) {
  return (
    <span className={[
      'px-1.5 py-0.5 rounded text-xs font-medium',
      matched
        ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 font-semibold'
        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
    ].join(' ')}>
      {tag}
    </span>
  );
}
