import { Router } from 'express';
import multer from 'multer';
import { getProfile, updateProfile, uploadResume, downloadResume, deleteResume } from '../controllers/profile.controller';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

export const profileRouter: Router = Router();

profileRouter.get('/',                    getProfile);
profileRouter.put('/',                    updateProfile);
profileRouter.post('/resume',             upload.single('resume'), uploadResume);
profileRouter.get('/resume/download',     downloadResume);
profileRouter.delete('/resume',           deleteResume);
