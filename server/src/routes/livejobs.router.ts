import { Router } from 'express';
import { getWwrJobs } from '../controllers/livejobs.controller';

export const liveJobsRouter: Router = Router();

liveJobsRouter.get('/wwr', getWwrJobs);
