import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { UserModel } from '../models/User.model';
import { createError } from '../middleware/errorHandler';
import { signAuthToken } from '../config/auth';

interface LoginBody {
  email?: string;
  password?: string;
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body as LoginBody;

    if (!email || !password) {
      next(createError(400, 'Email and password are required'));
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await UserModel.findOne({ email: normalizedEmail });
    if (!user) {
      next(createError(401, 'Invalid email or password'));
      return;
    }

    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
      next(createError(401, 'Invalid email or password'));
      return;
    }

    const token = signAuthToken({ sub: user.id, email: user.email });
    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (err) {
    next(err);
  }
}
