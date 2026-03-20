import bcrypt from 'bcryptjs';
import { UserModel } from '../models/User.model';
import seedUserJson from '../config/seed-user.json';

interface SeedConfig {
  email: string;
  phone: string;
  password: string;
}

function getSeedConfig(): SeedConfig | null {
  const email = seedUserJson.email?.trim().toLowerCase();
  const phone = seedUserJson.phone?.trim();
  const password = seedUserJson.password;

  if (!email || !phone || !password) {
    return null;
  }

  return { email, phone, password };
}

export async function seedAdminUser(): Promise<void> {
  const config = getSeedConfig();
  if (!config) {
    return;
  }

  const passwordHash = await bcrypt.hash(config.password, 12);
  await UserModel.findOneAndUpdate(
    { email: config.email },
    {
      $set: {
        email: config.email,
        phone: config.phone,
        passwordHash,
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}
