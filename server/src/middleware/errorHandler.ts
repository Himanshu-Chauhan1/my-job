import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';

export interface AppError extends Error {
  statusCode?:    number;
  isOperational?: boolean;
}

export function createError(statusCode: number, message: string): AppError {
  const err = new Error(message) as AppError;
  err.statusCode    = statusCode;
  err.isOperational = true;
  return err;
}

// Express requires all 4 parameters — even if _next is unused
export const errorHandler: ErrorRequestHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const status  = err.statusCode ?? 500;
  const message = err.isOperational ? err.message : 'Internal server error';

  if (!err.isOperational) {
    console.error('[Unhandled Error]', err);
  }

  res.status(status).json({ error: message });
};
