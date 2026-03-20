import { useRef } from 'react';
import { exportJSON, exportCSV } from '../../utils/exportUtils';
import type { Job } from '../../types';

interface Props { jobs: Job[]; onImport: (imported: Job[]) => void; }

export function ExportImportBar({ jobs, onImport }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) { return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as Job[];
        if (!Array.isArray(data)) { throw new Error('Invalid format'); }
        onImport(data);
      } catch {
        alert('Invalid JSON file. Use a file exported from this dashboard.');
      }
    };
    reader.readAsText(file);
    if (fileRef.current) { fileRef.current.value = ''; }
  }

  const btnCls = 'px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer';

  return (
    <div className="flex gap-2 items-center">
      <button onClick={() => exportJSON(jobs)} className={btnCls}>Export JSON</button>
      <button onClick={() => exportCSV(jobs)}  className={btnCls}>Export CSV</button>
      <label className={btnCls}>
        Import
        <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="sr-only" />
      </label>
    </div>
  );
}
