export type WorkType  = 'remote' | 'hybrid' | 'onsite';
export type StatusKey = 'saved' | 'applied' | 'interviewing' | 'offer' | 'rejected' | 'ghosted';
export type SortKey   = 'date-desc' | 'date-asc' | 'company' | 'status';
export type BoardTab  = 'all' | 'remote' | 'hybrid';
export type MatchTier = 'strong' | 'good' | 'low' | 'none';

export interface Job {
  id:           string;
  createdAt:    string;
  updatedAt:    string;
  company:      string;
  role:         string;
  workType:     WorkType;
  location:     string;
  status:       StatusKey;
  appliedDate:  string | null;
  followUpDate: string | null;
  source:       string;
  salaryMin:    number | null;
  salaryMax:    number | null;
  jobUrl:       string;
  notes:        string;
}

export type JobFormData = Omit<Job, 'id' | 'createdAt' | 'updatedAt'>;

export type LiveJobSource = 'remoteok' | 'remotive' | 'arbeitnow' | 'wwr';

export interface LiveJob {
  id:        string;
  source:    LiveJobSource;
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

// Keep for any legacy references
export interface RemoteOKJob {
  id:           string;
  company:      string;
  company_logo: string;
  position:     string;
  tags:         string[];
  logo:         string;
  description:  string;
  date:         string;
  url:          string;
  apply_url:    string | null;
  salary_min:   number;
  salary_max:   number;
  location:     string;
  epoch:        number;
}

export interface BoardConfig {
  id:    string;
  name:  string;
  abbr:  string;
  color: string;
  urls: {
    all:    string;
    remote: string;
    hybrid: string;
  };
}

export interface MatchResult {
  matched: string[];
  score:   number;
  pct:     number;
  tier:    MatchTier;
}

export interface StatusMeta {
  label: string;
  color: string;
}

export interface AuthUser {
  id: string;
  email: string;
  phone: string;
}

export interface AuthState {
  token: string | null;
  user: AuthUser | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface UserProfile {
  name:       string;
  role:       string;
  experience: string;
  location:   string;
  skills:     string[];
  linkedin:   string;
  github:     string;
}

export interface ResumeInfo {
  filename:   string;
  mimetype:   string;
  size:       number;
  uploadedAt: string;
}

export interface ProfileData {
  profile: UserProfile;
  resume:  ResumeInfo | null;
}

export type ProfileUpdate = Partial<UserProfile>;
