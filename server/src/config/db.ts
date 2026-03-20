import mongoose from 'mongoose';

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGO_URI;
  if (!uri) { throw new Error('MONGO_URI is not set in environment variables'); }

  mongoose.connection.on('error',        err  => console.error('[MongoDB] Connection error:', err));
  mongoose.connection.on('disconnected', ()   => console.warn('[MongoDB] Disconnected'));
  mongoose.connection.on('reconnected',  ()   => console.log('[MongoDB] Reconnected'));

  await mongoose.connect(uri);
  console.log(`[MongoDB] Connected to: ${mongoose.connection.host}`);
}
