import { useState, useMemo } from 'react';
import { useLiveJobs } from '../../hooks/useLiveJobs';
import { scoreJob } from '../../utils/skillMatcher';
import { PROFILE, BOARDS } from '../../config/dashboard.config';
import { LiveJobCard } from './LiveJobCard';
import type { LiveJobSource } from '../../types';

type SortLive    = 'match' | 'date';
type SourceFilter = LiveJobSource | 'all';

const PAGE_SIZE = 9;

interface SourceMeta {
  id:    SourceFilter;
  label: string;
  dot:   string;
}

const LIVE_SOURCES: SourceMeta[] = [
  { id: 'all',       label: 'All',              dot: 'bg-slate-400'  },
  { id: 'remoteok',  label: 'RemoteOK',         dot: 'bg-emerald-500' },
  { id: 'remotive',  label: 'Remotive',         dot: 'bg-violet-500'  },
  { id: 'arbeitnow', label: 'Arbeitnow',        dot: 'bg-sky-500'     },
  { id: 'wwr',       label: 'We Work Remotely', dot: 'bg-amber-500'   },
];

// Portals that have no public API — show as "Browse" links
// Map board IDs to the portal's "all" search URL
const BROWSE_PORTALS = BOARDS
  .filter(b => !['remoteok', 'weworkremotely'].includes(b.id))
  .map(b => ({ id: b.id, name: b.name, url: b.urls.all, color: b.color }));

export function LiveJobsSection() {
  const { jobs, loading, errors, counts } = useLiveJobs();
  const [sort,         setSort]         = useState<SortLive>('match');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [showAll,      setShowAll]      = useState(false);

  const scored = useMemo(() =>
    jobs.map(job => ({ job, match: scoreJob(job.tags, job.title, [...PROFILE.skills]) })),
    [jobs]
  );

  const sorted = useMemo(() => {
    const tierRank = { strong: 3, good: 2, low: 1, none: 0 };
    return [...scored]
      .filter(({ job }) => sourceFilter === 'all' || job.source === sourceFilter)
      .sort((a, b) => {
        if (sort === 'match') {
          const tr = tierRank[b.match.tier] - tierRank[a.match.tier];
          if (tr !== 0) { return tr; }
          const pr = b.match.pct - a.match.pct;
          if (pr !== 0) { return pr; }
        }
        return new Date(b.job.postedAt).getTime() - new Date(a.job.postedAt).getTime();
      });
  }, [scored, sort, sourceFilter]);

  function handleSourceChange(s: SourceFilter) {
    setSourceFilter(s);
    setShowAll(false);
  }

  const visible  = showAll ? sorted : sorted.slice(0, PAGE_SIZE);
  const totalLive = jobs.length;
  const hasJobs   = sorted.length > 0;
  const allCounts: Record<SourceFilter, number> = { all: totalLive, ...counts };

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-5">

      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">
          Recommended Jobs
          {!loading && totalLive > 0 && (
            <span className="ml-2 text-xs font-normal text-slate-400">{totalLive} live listings</span>
          )}
        </h2>

        {!loading && hasJobs && (
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
            {(['match', 'date'] as SortLive[]).map(s => (
              <button
                key={s}
                onClick={() => setSort(s)}
                className={[
                  'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                  sort === s
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300',
                ].join(' ')}
              >
                {s === 'match' ? 'Best Match' : 'Newest'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Live-feed source filter pills */}
      {!loading && totalLive > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {LIVE_SOURCES
            .filter(s => s.id === 'all' || allCounts[s.id as LiveJobSource] > 0 || errors[s.id as LiveJobSource])
            .map(s => {
              const failed = s.id !== 'all' && !!errors[s.id as LiveJobSource];
              return (
                <button
                  key={s.id}
                  onClick={() => !failed && handleSourceChange(s.id)}
                  disabled={failed}
                  title={failed ? `${s.label} unavailable` : undefined}
                  className={[
                    'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors',
                    failed
                      ? 'border-slate-100 dark:border-slate-800 text-slate-300 dark:text-slate-600 cursor-default'
                      : sourceFilter === s.id
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600',
                  ].join(' ')}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${failed ? 'bg-slate-300 dark:bg-slate-600' : s.dot}`} />
                  {s.label}
                  {!failed && (
                    <span className={[
                      'px-1 rounded text-[10px] font-semibold',
                      sourceFilter === s.id
                        ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400',
                    ].join(' ')}>
                      {allCounts[s.id]}
                    </span>
                  )}
                  {failed && <span className="text-[10px] text-slate-400">off</span>}
                </button>
              );
            })}
        </div>
      )}

      {/* Browse on portal row — portals with no public API */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 shrink-0">Also search on:</span>
        {BROWSE_PORTALS.map(p => (
          <a
            key={p.id}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {p.name}
            <svg className="w-2.5 h-2.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        ))}
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-700/60 p-4 animate-pulse">
              <div className="flex gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-slate-200 dark:bg-slate-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                </div>
              </div>
              <div className="flex gap-1.5">
                <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded w-16" />
                <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded w-20" />
                <div className="h-5 bg-slate-100 dark:bg-slate-800 rounded w-14" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All sources failed */}
      {!loading && totalLive === 0 && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-950/30 p-6 text-center">
          <p className="text-2xl mb-2">⚠️</p>
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400">Live job feeds unavailable right now</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Use the "Also search on" links above or the Job Boards section below.
          </p>
        </div>
      )}

      {/* Empty state for active filter */}
      {!loading && totalLive > 0 && !hasJobs && (
        <div className="text-center py-10 text-slate-400 text-sm">No jobs found for this filter.</div>
      )}

      {/* Job grid */}
      {!loading && hasJobs && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map(({ job, match }) => (
              <LiveJobCard key={job.id} job={job} match={match} />
            ))}
          </div>

          {sorted.length > PAGE_SIZE && (
            <div className="text-center mt-4">
              <button
                onClick={() => setShowAll(prev => !prev)}
                className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
              >
                {showAll ? 'Show fewer' : `Show all ${sorted.length} jobs`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
