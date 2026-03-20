import { Response, NextFunction } from 'express';
import { UserModel } from '../models/User.model';
import { AuthenticatedRequest } from '../middleware/auth';
import { createError } from '../middleware/errorHandler';

// GET /api/profile
export async function getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await UserModel.findById(req.auth!.userId).select('-passwordHash -resume.data');
    if (!user) { next(createError(404, 'User not found')); return; }

    res.json({
      profile: user.profile,
      resume: user.resume
        ? { filename: user.resume.filename, mimetype: user.resume.mimetype, size: user.resume.size, uploadedAt: user.resume.uploadedAt }
        : null,
    });
  } catch (err) { next(err); }
}

// PUT /api/profile
export async function updateProfile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, role, experience, location, skills, linkedin, github } = req.body as Record<string, unknown>;

    const patch: Record<string, unknown> = {};
    if (typeof name       === 'string') { patch['profile.name']       = name.trim(); }
    if (typeof role       === 'string') { patch['profile.role']       = role.trim(); }
    if (typeof experience === 'string') { patch['profile.experience'] = experience.trim(); }
    if (typeof location   === 'string') { patch['profile.location']   = location.trim(); }
    if (typeof linkedin   === 'string') { patch['profile.linkedin']   = linkedin.trim(); }
    if (typeof github     === 'string') { patch['profile.github']     = github.trim(); }
    if (Array.isArray(skills))          { patch['profile.skills']     = (skills as unknown[]).filter((s): s is string => typeof s === 'string'); }

    const user = await UserModel.findByIdAndUpdate(
      req.auth!.userId,
      { $set: patch },
      { new: true, select: '-passwordHash -resume.data' }
    );
    if (!user) { next(createError(404, 'User not found')); return; }

    res.json({ profile: user.profile });
  } catch (err) { next(err); }
}

// POST /api/profile/resume
export async function uploadResume(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.file) { next(createError(400, 'No file uploaded')); return; }

    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (!allowed.includes(req.file.mimetype)) {
      next(createError(400, 'Only PDF and Word documents are allowed')); return;
    }

    await UserModel.findByIdAndUpdate(req.auth!.userId, {
      $set: {
        resume: {
          filename:   req.file.originalname,
          mimetype:   req.file.mimetype,
          size:       req.file.size,
          data:       req.file.buffer,
          uploadedAt: new Date(),
        },
      },
    });

    res.json({ filename: req.file.originalname, size: req.file.size, mimetype: req.file.mimetype });
  } catch (err) { next(err); }
}

// GET /api/profile/resume/download
export async function downloadResume(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await UserModel.findById(req.auth!.userId).select('resume');
    if (!user?.resume) { next(createError(404, 'No resume found')); return; }

    res.set('Content-Type', user.resume.mimetype);
    res.set('Content-Disposition', `attachment; filename="${user.resume.filename}"`);
    res.set('Content-Length', String(user.resume.size));
    res.send(user.resume.data);
  } catch (err) { next(err); }
}

// DELETE /api/profile/resume
export async function deleteResume(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    await UserModel.findByIdAndUpdate(req.auth!.userId, { $unset: { resume: 1 } });
    res.status(204).send();
  } catch (err) { next(err); }
}
