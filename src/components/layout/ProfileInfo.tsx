interface Props {
  name:       string;
  role:       string;
  experience: string;
  location:   string;
  skills:     readonly string[];
}

export function ProfileInfo({ name, role, experience, location, skills }: Props) {
  return (
    <div className="min-w-0">
      <h1 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">{name}</h1>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
        {role} · {experience} · {location}
      </p>
      <div className="flex flex-wrap gap-1 mt-2">
        {skills.slice(0, 9).map(s => (
          <span key={s} className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
            {s}
          </span>
        ))}
        {skills.length > 9 && (
          <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs">
            +{skills.length - 9} more
          </span>
        )}
      </div>
    </div>
  );
}
