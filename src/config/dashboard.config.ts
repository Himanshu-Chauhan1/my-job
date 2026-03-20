import type { BoardConfig, StatusKey, StatusMeta } from '../types';

export const PROFILE = {
  name:       'Himanshu Chauhan',
  role:       'Backend Developer',
  experience: '3.8 years',
  location:   'Delhi, India',
  skills: [
    'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'MongoDB',
    'MySQL', 'Redis', 'Prisma', 'Sequelize', 'AWS S3',
    'REST APIs', 'Microservices', 'JWT/OAuth', 'RBAC',
  ],
  linkedin: 'https://linkedin.com/in/himanshuchauhan',
  github:   'https://github.com/himanshuchauhan',
} as const;

export const BOARDS: BoardConfig[] = [
  {
    id: 'linkedin', name: 'LinkedIn', abbr: 'in', color: '#0077B5',
    urls: {
      all:    'https://www.linkedin.com/jobs/search/?keywords=Node.js%20Backend%20Developer&location=Delhi%2C%20India&f_E=4&f_TPR=r604800&sortBy=DD',
      remote: 'https://www.linkedin.com/jobs/search/?keywords=Node.js%20Backend%20Developer&f_WT=2&f_E=4&f_TPR=r604800&sortBy=DD',
      hybrid: 'https://www.linkedin.com/jobs/search/?keywords=Node.js%20Backend%20Developer&location=Delhi%2C%20India&f_WT=3&f_E=4&f_TPR=r604800&sortBy=DD',
    },
  },
  {
    id: 'indeed', name: 'Indeed India', abbr: 'in', color: '#003A9B',
    urls: {
      all:    'https://in.indeed.com/jobs?q=Node.js+Backend+Developer&l=Delhi%2C+India&fromage=7&sort=date',
      remote: 'https://in.indeed.com/jobs?q=Node.js+Backend+Developer&fromage=7&sort=date&remotejob=032b3046-06a3-4876-8dfd-474eb5e7ed11',
      hybrid: 'https://in.indeed.com/jobs?q=Node.js+Backend+Developer&l=Delhi%2C+India&fromage=7&sort=date',
    },
  },
  {
    id: 'naukri', name: 'Naukri', abbr: 'N', color: '#FF7555',
    urls: {
      all:    'https://www.naukri.com/nodejs-developer-jobs-in-delhi?experience=3&jobAge=7',
      remote: 'https://www.naukri.com/nodejs-developer-jobs?jobType=Work+From+Home&experience=3',
      hybrid: 'https://www.naukri.com/nodejs-developer-jobs-in-delhi?experience=3&jobAge=7',
    },
  },
  {
    id: 'wellfound', name: 'Wellfound', abbr: 'W', color: '#FB4514',
    urls: {
      all:    'https://wellfound.com/jobs?role=backend-engineer&skills=node.js&locationNames=India',
      remote: 'https://wellfound.com/jobs?role=backend-engineer&skills=node.js&remote=true&locationNames=India',
      hybrid: 'https://wellfound.com/jobs?role=backend-engineer&skills=node.js&locationNames=India',
    },
  },
  {
    id: 'remoteok', name: 'RemoteOK', abbr: 'R', color: '#16a34a',
    urls: {
      all:    'https://remoteok.com/remote-nodejs-jobs',
      remote: 'https://remoteok.com/remote-nodejs-jobs',
      hybrid: 'https://remoteok.com/remote-nodejs-jobs',
    },
  },
  {
    id: 'weworkremotely', name: 'We Work Remotely', abbr: 'W', color: '#1F8B4C',
    urls: {
      all:    'https://weworkremotely.com/remote-jobs/search?term=nodejs+backend',
      remote: 'https://weworkremotely.com/remote-jobs/search?term=nodejs+backend',
      hybrid: 'https://weworkremotely.com/remote-jobs/search?term=nodejs+backend',
    },
  },
  {
    id: 'nocode', name: 'NoCode.com', abbr: 'nc', color: '#7C3AED',
    urls: {
      all:    'https://nocode.com/jobs?q=backend+node',
      remote: 'https://nocode.com/jobs?q=backend+node&remote=true',
      hybrid: 'https://nocode.com/jobs?q=backend+node',
    },
  },
];

export const STATUS_META: Record<StatusKey, StatusMeta> = {
  saved:        { label: 'Saved',        color: 'violet'  },
  applied:      { label: 'Applied',      color: 'blue'    },
  interviewing: { label: 'Interviewing', color: 'amber'   },
  offer:        { label: 'Offer ✓',      color: 'emerald' },
  rejected:     { label: 'Rejected',     color: 'red'     },
  ghosted:      { label: 'Ghosted',      color: 'slate'   },
};

export const STATUSES = Object.keys(STATUS_META) as StatusKey[];

export const STORAGE_KEY = 'jobdash_jobs';
export const THEME_KEY   = 'jobdash_theme';
export const CACHE_KEY   = 'remoteok_cache';
export const CACHE_TS    = 'remoteok_cache_ts';
export const CACHE_TTL   = 5 * 60 * 1000;
