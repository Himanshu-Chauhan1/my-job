import { Request, Response, NextFunction } from 'express';
import https from 'https';

// ── In-memory cache ───────────────────────────────────────────────────────────
interface CacheEntry { data: WwrJob[]; ts: number; }
const cache = new Map<string, CacheEntry>();
const TTL   = 5 * 60 * 1000; // 5 min

function fromCache(key: string): WwrJob[] | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.ts < TTL) { return entry.data; }
  return null;
}

function toCache(key: string, data: WwrJob[]): void {
  cache.set(key, { data, ts: Date.now() });
}

// ── WWR RSS types ─────────────────────────────────────────────────────────────
export interface WwrJob {
  id:        string;
  source:    'wwr';
  company:   string;
  logo:      string;
  title:     string;
  tags:      string[];
  url:       string;
  postedAt:  string;
  salaryMin: number;
  salaryMax: number;
  location:  string;
}

// ── RSS fetch ─────────────────────────────────────────────────────────────────
const WWR_URL = 'https://weworkremotely.com/categories/remote-back-end-programming-jobs.rss';

// Minimal tech-keyword extractor for RSS jobs that don't expose tags
const TECH_KEYWORDS = [
  'node', 'nodejs', 'node.js', 'typescript', 'javascript', 'python', 'ruby',
  'golang', 'go', 'rust', 'java', 'kotlin', 'php', 'express', 'fastapi',
  'django', 'rails', 'postgresql', 'postgres', 'mysql', 'mongodb', 'redis',
  'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'graphql', 'rest', 'grpc',
  'microservices', 'api', 'backend', 'fullstack', 'full-stack', 'prisma', 'sequelize',
];

function extractTags(text: string): string[] {
  const lower = text.toLowerCase();
  return TECH_KEYWORDS.filter(kw => lower.includes(kw));
}

function extractCdata(block: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`, 'i');
  return (re.exec(block)?.[1] ?? '').trim();
}

// WWR title format: "  [Category] Job Title at Company Name  "
function parseWwrTitle(raw: string): { title: string; company: string } {
  const clean   = raw.replace(/^\s*\[[^\]]*\]\s*/, '').trim(); // strip [Category]
  const atIdx   = clean.lastIndexOf(' at ');
  if (atIdx !== -1) {
    return { title: clean.slice(0, atIdx).trim(), company: clean.slice(atIdx + 4).trim() };
  }
  return { title: clean, company: '' };
}

function fetchText(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 job-dashboard/1.0' } }, (res) => {
      if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode}`)); return; }
      const chunks: Buffer[] = [];
      res.on('data', (chunk: Buffer) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      res.on('error', reject);
    }).on('error', reject);
  });
}

function parseWwrRSS(xml: string): WwrJob[] {
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  const jobs: WwrJob[] = [];
  let m: RegExpExecArray | null;

  while ((m = itemRe.exec(xml)) !== null) {
    const block    = m[1];
    const rawTitle = extractCdata(block, 'title');
    const link     = extractCdata(block, 'link');
    const pubDate  = extractCdata(block, 'pubDate');
    const logo     = extractCdata(block, 'company_logo');
    const region   = extractCdata(block, 'region') || 'Remote';
    const desc     = extractCdata(block, 'description');

    if (!rawTitle || !link) { continue; }

    const { title, company } = parseWwrTitle(rawTitle);

    // Filter to English only
    if (/[\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]/.test(title + company)) { continue; }

    const tags    = extractTags(`${title} ${desc}`);
    const postedAt = pubDate ? new Date(pubDate).toISOString() : new Date().toISOString();
    const id      = link.split('/').filter(Boolean).pop() ?? link;

    jobs.push({ id: `wwr-${id}`, source: 'wwr', company, logo, title, tags, url: link, postedAt, salaryMin: 0, salaryMax: 0, location: region });
  }

  return jobs;
}

// ── Controller ────────────────────────────────────────────────────────────────
export async function getWwrJobs(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const cached = fromCache('wwr');
    if (cached) { res.json(cached); return; }

    const xml  = await fetchText(WWR_URL);
    const jobs = parseWwrRSS(xml);
    toCache('wwr', jobs);
    res.json(jobs);
  } catch (err) { next(err); }
}
