import { useState, useRef } from 'react';
import { ModalOverlay } from '../modal/ModalOverlay';
import type { UserProfile, ResumeInfo } from '../../types';

type Tab = 'profile' | 'resume';

interface Props {
  open:           boolean;
  profile:        UserProfile;
  resume:         ResumeInfo | null;
  onSave:         (data: Partial<UserProfile>) => Promise<void>;
  onUploadResume: (file: File) => Promise<void>;
  onDownload:     () => Promise<void>;
  onDeleteResume: () => Promise<void>;
  onClose:        () => void;
}

export function ProfileEditModal({ open, profile, resume, onSave, onUploadResume, onDownload, onDeleteResume, onClose }: Props) {
  const [tab,         setTab]         = useState<Tab>('profile');
  const [saving,      setSaving]      = useState(false);
  const [uploading,   setUploading]   = useState(false);
  const [deleting,    setDeleting]    = useState(false);
  const [error,       setError]       = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Profile form state
  const [name,       setName]       = useState(profile.name);
  const [role,       setRole]       = useState(profile.role);
  const [experience, setExperience] = useState(profile.experience);
  const [location,   setLocation]   = useState(profile.location);
  const [linkedin,   setLinkedin]   = useState(profile.linkedin);
  const [github,     setGithub]     = useState(profile.github);
  const [skillsRaw,  setSkillsRaw]  = useState(profile.skills.join(', '));

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      await onSave({
        name,
        role,
        experience,
        location,
        linkedin,
        github,
        skills: skillsRaw.split(',').map(s => s.trim()).filter(Boolean),
      });
      onClose();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) { return; }
    setUploading(true);
    setError(null);
    try {
      await onUploadResume(file);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (fileRef.current) { fileRef.current.value = ''; }
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await onDeleteResume();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setDeleting(false);
    }
  }

  function formatBytes(bytes: number): string {
    if (bytes < 1024) { return `${bytes} B`; }
    if (bytes < 1024 * 1024) { return `${(bytes / 1024).toFixed(1)} KB`; }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <ModalOverlay open={open} onClose={onClose}>
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900 z-10">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Edit Profile</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-5 gap-4">
          {(['profile', 'resume'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-2.5 text-sm font-medium border-b-2 transition-colors capitalize ${
                tab === t
                  ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {t === 'resume' ? 'Resume' : 'Profile'}
            </button>
          ))}
        </div>

        <div className="p-5 space-y-4">
          {error && (
            <div className="px-3 py-2 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Profile Tab */}
          {tab === 'profile' && (
            <div className="space-y-3">
              {[
                { label: 'Name',       value: name,       set: setName       },
                { label: 'Role',       value: role,       set: setRole       },
                { label: 'Experience', value: experience, set: setExperience },
                { label: 'Location',   value: location,   set: setLocation   },
                { label: 'LinkedIn',   value: linkedin,   set: setLinkedin   },
                { label: 'GitHub',     value: github,     set: setGithub     },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">{label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={e => set(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Skills (comma-separated)</label>
                <textarea
                  value={skillsRaw}
                  onChange={e => setSkillsRaw(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors disabled:opacity-60 flex items-center gap-2"
                >
                  {saving && <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
                  Save
                </button>
              </div>
            </div>
          )}

          {/* Resume Tab */}
          {tab === 'resume' && (
            <div className="space-y-4">
              {resume ? (
                <div className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-2xl mt-0.5">📄</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{resume.filename}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {formatBytes(resume.size)} · Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => void onDownload()}
                      className="px-2.5 py-1.5 text-xs rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-colors"
                    >
                      Download
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="px-2.5 py-1.5 text-xs rounded-lg border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors disabled:opacity-60"
                    >
                      {deleting ? '…' : 'Delete'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-500 dark:text-slate-400 text-sm">
                  No resume uploaded yet.
                </div>
              )}

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Upload PDF or Word document (max 10 MB)</p>
                <label className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
                  uploading
                    ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-950/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/20'
                }`}>
                  {uploading
                    ? <span className="w-4 h-4 border-2 border-indigo-400/40 border-t-indigo-500 rounded-full animate-spin" />
                    : <span className="text-lg">⬆️</span>
                  }
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {uploading ? 'Uploading…' : resume ? 'Replace resume' : 'Choose file'}
                  </span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={handleFileChange}
                    disabled={uploading}
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalOverlay>
  );
}
