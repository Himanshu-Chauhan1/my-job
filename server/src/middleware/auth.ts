import { Request, Response, NextFunction } from 'express';
import { createError } from './errorHandler';
import { verifyAuthToken } from '../config/auth';

export interface AuthenticatedRequest extends Request {
  auth?: {
    userId: string;
    email: string;
  };
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.header('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(createError(401, 'Unauthorized'));
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    next(createError(401, 'Unauthorized'));
    return;
  }

  try {
    const payload = verifyAuthToken(token);
    (req as AuthenticatedRequest).auth = {
      userId: payload.sub,
      email: payload.email,
    };
    next();
  } catch {
    next(createError(401, 'Unauthorized'));
  }
}
