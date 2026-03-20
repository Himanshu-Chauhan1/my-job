import type { MatchResult, MatchTier } from '../types';

/**
 * Normalize a skill string for comparison.
 * "Node.js" → "node", "PostgreSQL" → "postgresql", "REST APIs" → "restapis"
 */
function normalize(s: string): string {
  return s.toLowerCase().replace(/\.js$/i, '').replace(/[^a-z0-9]/g, '');
}

/**
 * Score a job against the user's profile skills.
 * Checks both explicit tags AND words extracted from the job title.
 * Pure function — no side effects.
 */
export function scoreJob(jobTags: string[], jobTitle: string, userSkills: string[]): MatchResult {
  if (!userSkills.length) {
    return { matched: [], score: 0, pct: 0, tier: 'none' };
  }

  // Split title into words and combine with tags as candidate terms
  const titleWords = jobTitle.split(/[\s/,|()]+/).filter(w => w.length > 1);
  const allTerms   = [...jobTags, ...titleWords];

  if (!allTerms.length) {
    return { matched: [], score: 0, pct: 0, tier: 'none' };
  }

  const skillSet = new Set(userSkills.map(normalize));

  // Match against tags first (explicit), then title words (implicit)
  const matchedTags   = jobTags.filter(tag => skillSet.has(normalize(tag)));
  const matchedTitle  = titleWords.filter(w => skillSet.has(normalize(w)));

  // Deduplicate matched labels
  const matchedSet  = new Set([...matchedTags, ...matchedTitle.map(w => w)]);
  const matched     = [...matchedSet];

  // Score: tag matches worth 1 pt, title-word matches worth 0.5 pt (bonus)
  const score = matchedTags.length + matchedTitle.length * 0.5;

  // Percentage based on user skills covered (how many of my skills appear in this job)
  const pct = Math.min(100, Math.round((matchedSet.size / userSkills.length) * 100 * 3));

  let tier: MatchTier;
  if (pct >= 60 || matchedSet.size >= 4)       { tier = 'strong'; }
  else if (pct >= 25 || matchedSet.size >= 2)  { tier = 'good'; }
  else if (matchedSet.size >= 1)               { tier = 'low'; }
  else                                         { tier = 'none'; }

  return { matched, score, pct, tier };
}
