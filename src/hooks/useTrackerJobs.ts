import { useState, useEffect, useCallback } from 'react';
import { ApiError, jobApi } from '../services/jobApi';
import { today } from '../utils/dateUtils';
import type { Job, JobFormData, StatusKey } from '../types';

export function useTrackerJobs(onUnauthorized?: () => void, enabled = true) {
  const [jobs,       setJobs]       = useState<Job[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState<string | null>(null);
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());

  const handleError = useCallback((err: unknown) => {
    const apiErr = err as ApiError;
    if (apiErr?.status === 401) {
      onUnauthorized?.();
      setError('Your session expired. Please sign in again.');
      return;
    }
    setError((err as Error).message);
  }, [onUnauthorized]);

  // ── Initial fetch ──────────────────────────────────────────────
  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      setJobs([]);
      return;
    }
    setLoading(true);
    jobApi.getAll()
      .then(setJobs)
      .catch(handleError)
      .finally(() => setLoading(false));
  }, [enabled, handleError]);

  const clearError = useCallback(() => setError(null), []);

  // ── CRUD ───────────────────────────────────────────────────────
  const addJob = useCallback(async (data: JobFormData): Promise<void> => {
    try {
      const job = await jobApi.create(data);
      setJobs(prev => [job, ...prev]);
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [handleError]);

  const updateJob = useCallback(async (id: string, data: Partial<JobFormData>): Promise<void> => {
    try {
      const job = await jobApi.update(id, data);
      setJobs(prev => prev.map(j => (j.id === id ? job : j)));
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [handleError]);

  const deleteJob = useCallback(async (id: string): Promise<void> => {
    try {
      await jobApi.remove(id);
      setJobs(prev => prev.filter(j => j.id !== id));
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [handleError]);

  // Optimistic update — UI responds instantly, rolls back on failure
  const updateStatus = useCallback(async (id: string, status: StatusKey): Promise<void> => {
    const snapshot = jobs;

    // 1. Apply immediately to local state
    setJobs(prev => prev.map(j => {
      if (j.id !== id) { return j; }
      const patch: Partial<Job> = { status, updatedAt: new Date().toISOString() };
      if (status === 'applied' && !j.appliedDate) { patch.appliedDate = today(); }
      return { ...j, ...patch };
    }));

    // 2. Mark row as pending
    setPendingIds(prev => new Set(prev).add(id));

    try {
      const updated = await jobApi.patchStatus(id, status);
      // Replace optimistic data with server-confirmed document
      setJobs(prev => prev.map(j => (j.id === id ? updated : j)));
    } catch (err) {
      // Roll back on failure
      setJobs(snapshot);
      handleError(err);
    } finally {
      setPendingIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }, [handleError, jobs]);

  const importJobs = useCallback(async (imported: Job[]): Promise<void> => {
    try {
      const result = await jobApi.import(imported);
      setJobs(result);
    } catch (err) {
      handleError(err);
      throw err;
    }
  }, [handleError]);

  return { jobs, loading, error, pendingIds, clearError, addJob, updateJob, deleteJob, updateStatus, importJobs };
}
