import { startDb } from "./db";
import { validateEnv } from "./validation/validateEnv";
import { createApp } from "./app";
import { pinoLogger } from "shared-pkg";
import {} from "bun";

export const env = await validateEnv();
export const db = await startDb();

const app = createApp();

const port = Number(process.env.PORT || 3333);

Bun.serve({
  fetch: app.fetch,
  port,
});

pinoLogger.info(`Auth service is running on http://localhost:${port}`);
