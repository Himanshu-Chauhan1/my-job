import type { BoardConfig, BoardTab } from '../../types';

interface Props { board: BoardConfig; tab: BoardTab; }

export function BoardCard({ board, tab }: Props) {
  const url = board.urls[tab];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-4 transition-all hover:-translate-y-1 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-600"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0"
        style={{ backgroundColor: board.color }}
      >
        {board.abbr}
      </div>
      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 text-center leading-tight">
        {board.name}
      </span>
      <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium group-hover:underline">
        Search →
      </span>
    </a>
  );
}
