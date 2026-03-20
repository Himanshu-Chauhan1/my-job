import { useState, useEffect, useCallback } from 'react';
import { profileApi } from '../services/profileApi';
import { PROFILE } from '../config/dashboard.config';
import type { UserProfile, ResumeInfo, ProfileUpdate } from '../types';

export interface DisplayProfile extends UserProfile {
  linkedin: string;
  github:   string;
}

export function useProfile(enabled = true) {
  const [profile,  setProfile]  = useState<UserProfile | null>(null);
  const [resume,   setResume]   = useState<ResumeInfo | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const fetch = useCallback(async () => {
    if (!enabled) { return; }
    setLoading(true);
    try {
      const data = await profileApi.get();
      setProfile(data.profile);
      setResume(data.resume);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => { void fetch(); }, [fetch]);

  const updateProfile = useCallback(async (data: ProfileUpdate) => {
    const res = await profileApi.update(data);
    setProfile(res.profile);
  }, []);

  const uploadResume = useCallback(async (file: File) => {
    const info = await profileApi.uploadResume(file);
    setResume({ ...info, uploadedAt: new Date().toISOString() });
  }, []);

  const downloadResume = useCallback(async () => {
    const { blob, filename } = await profileApi.downloadResume();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const deleteResume = useCallback(async () => {
    await profileApi.deleteResume();
    setResume(null);
  }, []);

  // Merge DB profile with config defaults (config is fallback if DB is empty)
  const displayProfile: DisplayProfile = {
    name:       profile?.name       || PROFILE.name,
    role:       profile?.role       || PROFILE.role,
    experience: profile?.experience || PROFILE.experience,
    location:   profile?.location   || PROFILE.location,
    skills:     profile?.skills?.length ? profile.skills : [...PROFILE.skills],
    linkedin:   profile?.linkedin   || PROFILE.linkedin,
    github:     profile?.github     || PROFILE.github,
  };

  return { displayProfile, resume, loading, error, updateProfile, uploadResume, downloadResume, deleteResume, refresh: fetch };
}
