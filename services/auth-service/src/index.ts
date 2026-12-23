import { applyMigrations, startDb } from "./db";
import { validateEnv } from "./validation/validateEnv";
import { createApp } from "./app";
import { pinoLogger } from "shared-pkg";
import { startCache } from "./redis";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { userRefreshTokenRelation } from "./db/relations/AuthRefreshToken.relation";
import { RedisClient } from "bun";

export const env = await validateEnv();
export const db = await startDb();
export const redis = await startCache();

await applyMigrations(db);

export type RedisType = typeof RedisClient;
export type DbType = typeof db;

const app = await createApp();

const port = Number(env.PORT || 3333);

Bun.serve({
  fetch: app.fetch,
  port,
});

pinoLogger.info(`Auth service is running on http://localhost:${port}`);


