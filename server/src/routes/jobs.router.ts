import { Router } from 'express';
import {
  getAllJobs,
  createJob,
  updateJob,
  patchJobStatus,
  deleteJob,
  importJobs,
} from '../controllers/jobs.controller';

export const jobsRouter = Router();

// IMPORTANT: literal paths before parameterised ones — /import must precede /:id
jobsRouter.post('/import',       importJobs);

jobsRouter.get('/',              getAllJobs);
jobsRouter.post('/',             createJob);
jobsRouter.put('/:id',           updateJob);
jobsRouter.patch('/:id/status',  patchJobStatus);
jobsRouter.delete('/:id',        deleteJob);
