import type { Job } from '../types';
import { today, addDays } from './dateUtils';

function newId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

export function createSeedJobs(): Job[] {
  const ref = today();
  return [
    {
      id: newId(), createdAt: ref, updatedAt: ref,
      company: 'Razorpay', role: 'Senior Backend Engineer',
      workType: 'hybrid', location: 'Delhi NCR / Bengaluru',
      status: 'applied', appliedDate: ref, followUpDate: addDays(ref, 7),
      source: 'linkedin', salaryMin: 30, salaryMax: 45,
      jobUrl: '', notes: 'Strong match — Node.js + Kafka + PostgreSQL stack.',
    },
    {
      id: newId(), createdAt: ref, updatedAt: ref,
      company: 'Postman', role: 'Backend Developer',
      workType: 'remote', location: 'Remote',
      status: 'saved', appliedDate: null, followUpDate: null,
      source: 'wellfound', salaryMin: 25, salaryMax: 40,
      jobUrl: '', notes: 'Remote-first culture. Apply this week.',
    },
    {
      id: newId(), createdAt: ref, updatedAt: ref,
      company: 'Zepto', role: 'Node.js Backend Engineer',
      workType: 'hybrid', location: 'Gurgaon',
      status: 'interviewing', appliedDate: addDays(ref, -10), followUpDate: addDays(ref, 2),
      source: 'naukri', salaryMin: 22, salaryMax: 35,
      jobUrl: '', notes: 'Round 2: System design scheduled.',
    },
    {
      id: newId(), createdAt: ref, updatedAt: ref,
      company: 'Remote.io', role: 'API Engineer (Node.js)',
      workType: 'remote', location: 'Remote — International',
      status: 'applied', appliedDate: addDays(ref, -3), followUpDate: addDays(ref, 4),
      source: 'remoteok', salaryMin: 60, salaryMax: 90,
      jobUrl: '', notes: 'USD salary. Time zone flexible.',
    },
    {
      id: newId(), createdAt: ref, updatedAt: ref,
      company: 'CRED', role: 'Backend Engineer — Payments',
      workType: 'hybrid', location: 'Delhi NCR',
      status: 'rejected', appliedDate: addDays(ref, -20), followUpDate: null,
      source: 'linkedin', salaryMin: 28, salaryMax: 42,
      jobUrl: '', notes: 'Rejected post round 1. Need more Kafka experience.',
    },
  ];
}
