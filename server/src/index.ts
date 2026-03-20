import "dotenv/config";
import { connectDB } from "./config/db";
import { createApp } from "./app";
import { seedAdminUser } from "./scripts/seedAdmin";

const PORT = process.env.PORT ?? 4000;

async function main() {
  await connectDB();
  await seedAdminUser();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[Server] Running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("[Server] Failed to start:", err);
  process.exit(1);
});
