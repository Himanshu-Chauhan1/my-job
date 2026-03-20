import { ProfileAvatar } from './ProfileAvatar';
import { ProfileInfo } from './ProfileInfo';
import { ThemeToggle } from './ThemeToggle';
import type { UserProfile } from '../../types';

interface Props {
  profile:        UserProfile;
  isDark:         boolean;
  onToggleTheme:  () => void;
  onEditProfile?: () => void;
  onLogout?:      () => void;
}

export function Header({ profile, isDark, onToggleTheme, onEditProfile, onLogout }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
        <ProfileAvatar name={profile.name} size="md" />

        <div className="flex-1 min-w-0">
          <ProfileInfo
            name={profile.name}
            role={profile.role}
            experience={profile.experience}
            location={profile.location}
            skills={profile.skills}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            GitHub
          </a>
          {onEditProfile && (
            <button
              onClick={onEditProfile}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Edit Profile
            </button>
          )}
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          {onLogout && (
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:border-red-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
