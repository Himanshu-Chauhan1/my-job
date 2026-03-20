import { useState } from 'react';
import { Header } from './components/layout/Header';
import { LoginForm } from './components/auth/LoginForm';
import { StatsBar } from './components/stats/StatsBar';
import { BoardsSection } from './components/boards/BoardsSection';
import { LiveJobsSection } from './components/livejobs/LiveJobsSection';
import { TrackerSection } from './components/tracker/TrackerSection';
import { JobModal } from './components/modal/JobModal';
import { ConfirmDialog } from './components/modal/ConfirmDialog';
import { ProfileEditModal } from './components/profile/ProfileEditModal';
import { useTheme } from './hooks/useTheme';
import { useAuth } from './hooks/useAuth';
import { useTrackerJobs } from './hooks/useTrackerJobs';
import { useProfile } from './hooks/useProfile';
import type { Job, JobFormData, StatusKey } from './types';

export function App() {
  const { isDark, toggle } = useTheme();
  const { isAuthenticated, authLoading, authError, login, logout, clearAuthError } = useAuth();
  const { jobs, loading, error, pendingIds, clearError, addJob, updateJob, deleteJob, updateStatus, importJobs } = useTrackerJobs(logout, isAuthenticated);
  const { displayProfile, resume, updateProfile, uploadResume, downloadResume, deleteResume } = useProfile(isAuthenticated);

  const [modalOpen,       setModalOpen]       = useState(false);
  const [editingJob,      setEditingJob]       = useState<Job | null>(null);
  const [confirmId,       setConfirmId]        = useState<string | null>(null);
  const [statusFilter,    setStatusFilter]     = useState('');
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  function openAdd() { setEditingJob(null); setModalOpen(true); }
  function openEdit(job: Job) { setEditingJob(job); setModalOpen(true); }
  function closeModal() { setModalOpen(false); setEditingJob(null); }

  async function handleSave(data: JobFormData): Promise<void> {
    if (editingJob) { await updateJob(editingJob.id, data); }
    else            { await addJob(data); }
    closeModal();
  }

  async function handleDeleteExecute(): Promise<void> {
    if (confirmId) { await deleteJob(confirmId); }
    setConfirmId(null);
  }

  async function handleLogin(email: string, password: string): Promise<void> {
    clearAuthError();
    await login({ email, password });
  }

  const confirmingJob = jobs.find(j => j.id === confirmId);

  if (!isAuthenticated) {
    return (
      <LoginForm
        loading={authLoading}
        error={authError}
        onSubmit={handleLogin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Header
        profile={displayProfile}
        isDark={isDark}
        onToggleTheme={toggle}
        onEditProfile={() => setProfileModalOpen(true)}
        onLogout={logout}
      />

      {/* API error banner */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-400 text-sm">
            <span>⚠️ {error}</span>
            <button onClick={clearError} className="text-red-500 hover:text-red-700 font-bold shrink-0">✕</button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-5">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3 text-slate-400">
              <svg className="w-8 h-8 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <span className="text-sm">Connecting to database…</span>
            </div>
          </div>
        ) : (
          <>
            <StatsBar
              jobs={jobs}
              activeStatus={statusFilter}
              onStatusClick={(s: StatusKey) => setStatusFilter(prev => prev === s ? '' : s)}
            />

            <BoardsSection />

            <LiveJobsSection />

            <TrackerSection
              jobs={jobs}
              pendingIds={pendingIds}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onAdd={openAdd}
              onEdit={openEdit}
              onDelete={setConfirmId}
              onStatusChange={updateStatus}
              onImport={importJobs}
            />
          </>
        )}
      </main>

      <JobModal
        open={modalOpen}
        job={editingJob}
        onSave={handleSave}
        onClose={closeModal}
      />

      <ConfirmDialog
        open={confirmId !== null}
        message={`Delete "${confirmingJob?.company ?? 'this job'}"? This cannot be undone.`}
        onConfirm={handleDeleteExecute}
        onCancel={() => setConfirmId(null)}
      />

      <ProfileEditModal
        open={profileModalOpen}
        profile={displayProfile}
        resume={resume}
        onSave={updateProfile}
        onUploadResume={uploadResume}
        onDownload={downloadResume}
        onDeleteResume={deleteResume}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
