import { startDb } from "../db";
import { validateEnv } from "../validation/validate.env";
import { createApp } from "./app";
import { pinoLogger } from "shared";

export const env = await validateEnv();
export const db = await startDb();

const app = createApp();

const port = Number(process.env.PORT || 3333);

export default {
  port,
  fetch: app.fetch,
};
pinoLogger.info(`Auth service is running on http://localhost:${port}`);
