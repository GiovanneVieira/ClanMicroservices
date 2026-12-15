import { Pool } from "pg";
import { env } from "../index";
import { pinoLogger } from "shared-pkg";
import { drizzle } from "drizzle-orm/node-postgres";

export const startDb = async () => {
  try {
    pinoLogger.info("Starting DB pool...");
    const pool = new Pool({
      connectionString: env.DATABASE_URL,
      idleTimeoutMillis: 5000,
    });

    await pool.connect();

    pinoLogger.info("DB pool started successfully");

    pinoLogger.info("Connecting to the database...");
    const db = drizzle({
      client: pool,
    });

    await db.execute("select 1");
    pinoLogger.info("Connected to the database successfully");

    return db;
  } catch (err) {
    pinoLogger.error(err, "Error starting the database");
    process.exit(1);
  }
};
