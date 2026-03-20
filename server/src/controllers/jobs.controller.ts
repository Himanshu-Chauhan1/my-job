import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { JobModel, StatusKey } from '../models/Job.model';
import { createError } from '../middleware/errorHandler';

const VALID_STATUSES: StatusKey[] = ['saved', 'applied', 'interviewing', 'offer', 'rejected', 'ghosted'];

function validateObjectId(id: string, next: NextFunction): boolean {
  if (!mongoose.isValidObjectId(id)) {
    next(createError(400, `Invalid job id: ${id}`));
    return false;
  }
  return true;
}

// GET /api/jobs
export async function getAllJobs(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const jobs = await JobModel.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) { next(err); }
}

// POST /api/jobs
export async function createJob(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const job = await JobModel.create(req.body as object);
    res.status(201).json(job);
  } catch (err) { next(err); }
}

// PUT /api/jobs/:id
export async function updateJob(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!validateObjectId(req.params.id, next)) { return; }
    const job = await JobModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body as object },
      { new: true, runValidators: true }
    );
    if (!job) { next(createError(404, 'Job not found')); return; }
    res.json(job);
  } catch (err) { next(err); }
}

// PATCH /api/jobs/:id/status
export async function patchJobStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!validateObjectId(req.params.id, next)) { return; }

    const { status } = req.body as { status: StatusKey };
    if (!VALID_STATUSES.includes(status)) {
      next(createError(400, `Invalid status: ${status}`)); return;
    }

    const patch: Record<string, unknown> = { status };

    // Auto-set appliedDate when first transitioning to 'applied'
    if (status === 'applied') {
      const existing = await JobModel.findById(req.params.id).select('appliedDate');
      if (existing && !existing.appliedDate) {
        patch.appliedDate = new Date().toISOString().slice(0, 10);
      }
    }

    const job = await JobModel.findByIdAndUpdate(
      req.params.id,
      { $set: patch },
      { new: true, runValidators: true }
    );
    if (!job) { next(createError(404, 'Job not found')); return; }
    res.json(job);
  } catch (err) { next(err); }
}

// DELETE /api/jobs/:id
export async function deleteJob(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!validateObjectId(req.params.id, next)) { return; }
    const job = await JobModel.findByIdAndDelete(req.params.id);
    if (!job) { next(createError(404, 'Job not found')); return; }
    res.status(204).send();
  } catch (err) { next(err); }
}

// POST /api/jobs/import  (bulk replace — must be registered before /:id)
export async function importJobs(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const incoming = req.body as unknown;
    if (!Array.isArray(incoming)) {
      next(createError(400, 'Request body must be an array of jobs')); return;
    }
    // Atomic-ish bulk replace (single-node; use sessions for replica sets)
    await JobModel.deleteMany({});
    const inserted = await JobModel.insertMany(incoming as object[], { ordered: false });
    res.status(201).json(inserted);
  } catch (err) { next(err); }
}
