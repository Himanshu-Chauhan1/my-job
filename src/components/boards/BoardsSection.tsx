import { useState } from 'react';
import { BoardTypeTabs } from './BoardTypeTabs';
import { BoardsGrid } from './BoardsGrid';
import type { BoardTab } from '../../types';

export function BoardsSection() {
  const [tab, setTab] = useState<BoardTab>('all');

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Job Boards</h2>
        <BoardTypeTabs active={tab} onChange={setTab} />
      </div>
      <BoardsGrid tab={tab} />
    </section>
  );
}
