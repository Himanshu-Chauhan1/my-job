import { MatchBadge } from './MatchBadge';
import { SkillPill } from './SkillPill';
import { fmtSalaryUSD } from '../../utils/formatUtils';
import { initials } from '../../utils/formatUtils';
import type { LiveJob, MatchResult } from '../../types';

const SOURCE_LABEL: Record<LiveJob['source'], string> = {
  remoteok:  'RemoteOK',
  remotive:  'Remotive',
  arbeitnow: 'Arbeitnow',
  wwr:       'We Work Remotely',
};

const SOURCE_COLOR: Record<LiveJob['source'], string> = {
  remoteok:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  remotive:  'bg-violet-100  text-violet-700  dark:bg-violet-900/30  dark:text-violet-400',
  arbeitnow: 'bg-sky-100     text-sky-700     dark:bg-sky-900/30     dark:text-sky-400',
  wwr:       'bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-400',
};

function fmtPostedAt(iso: string): string {
  if (!iso) { return '—'; }
  const d    = new Date(iso);
  const diff = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (diff === 0) { return 'Today'; }
  if (diff === 1) { return 'Yesterday'; }
  if (diff < 7)  { return `${diff}d ago`; }
  if (diff < 30) { return `${Math.floor(diff / 7)}w ago`; }
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

interface Props { job: LiveJob; match: MatchResult; }

export function LiveJobCard({ job, match }: Props) {
  const salary     = fmtSalaryUSD(job.salaryMin, job.salaryMax);
  const matchedSet = new Set(match.matched.map(s => s.toLowerCase()));

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-700/60 bg-white dark:bg-slate-900 p-4 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-md transition-all">
      {/* Company header */}
      <div className="flex items-start gap-3">
        {job.logo ? (
          <img
            src={job.logo}
            alt={job.company}
            className="w-9 h-9 rounded-lg object-contain bg-slate-100 dark:bg-slate-800 shrink-0"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {initials(job.company)}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 truncate">{job.company}</p>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2">{job.title}</p>
        </div>

        <MatchBadge pct={match.pct} tier={match.tier} />
      </div>

      {/* Tags */}
      {job.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {job.tags.slice(0, 6).map(tag => (
            <SkillPill key={tag} tag={tag} matched={matchedSet.has(tag.toLowerCase())} />
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col gap-0.5">
          {salary && <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{salary}</span>}
          <div className="flex items-center gap-1.5">
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${SOURCE_COLOR[job.source]}`}>
              {SOURCE_LABEL[job.source]}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">{fmtPostedAt(job.postedAt)}</span>
          </div>
        </div>
        <a
          href={job.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
        >
          Apply →
        </a>
      </div>
    </div>
  );
}
