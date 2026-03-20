interface Props { message: string; }

export function LiveJobsError({ message }: Props) {
  return (
    <div className="rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/30 p-6 text-center">
      <p className="text-2xl mb-2">⚠️</p>
      <p className="text-sm font-medium text-red-700 dark:text-red-400">Could not load live jobs</p>
      <p className="text-xs text-red-500 dark:text-red-500 mt-1">{message}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
        Use the Job Boards section below to search manually.
      </p>
    </div>
  );
}
