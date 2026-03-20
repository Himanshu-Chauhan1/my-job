import { BOARDS } from '../../config/dashboard.config';
import { BoardCard } from './BoardCard';
import type { BoardTab } from '../../types';

interface Props { tab: BoardTab; }

export function BoardsGrid({ tab }: Props) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
      {BOARDS.map(board => <BoardCard key={board.id} board={board} tab={tab} />)}
    </div>
  );
}
