import type { MatchTier } from '../../types';

interface Props { pct: number; tier: MatchTier; }

const TIER_CLASSES: Record<MatchTier, string> = {
  strong: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  good:   'bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-400',
  low:    'bg-slate-100   text-slate-600   dark:bg-slate-800      dark:text-slate-400',
  none:   '',
};

export function MatchBadge({ pct, tier }: Props) {
  if (tier === 'none') { return null; }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${TIER_CLASSES[tier]}`}>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-current" />
      {pct}% match
    </span>
  );
}
