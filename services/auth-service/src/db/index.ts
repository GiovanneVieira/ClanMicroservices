import { Pool } from "pg";
import { pinoLogger } from "shared-pkg";
import { drizzle } from "drizzle-orm/node-postgres";
import { userRefreshTokenRelation } from "./relations/AuthRefreshToken.relation";
import { DbType } from "..";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { MigrationConfig } from "drizzle-orm/migrator";
import { validateEnv } from "../validation/validateEnv";

const env = await validateEnv();

export const startDb = async (url?: string) => {
  try {
    pinoLogger.info("Starting DB pool...");
    const pool = new Pool({
      connectionString: url ?? env.DATABASE_URL,
      idleTimeoutMillis: 5000,
    });

    await pool.connect();

    pinoLogger.info("DB pool started successfully");

    pinoLogger.info("Connecting to the database...");
    const db = drizzle({
      client: pool,
      relations: userRefreshTokenRelation,
    });

    await db.execute("select 1");
    pinoLogger.info("Connected to the database successfully");

    return db;
  } catch (err) {
    pinoLogger.error(err, "Error starting the database");
    process.exit(1);
  }
};

export async function applyMigrations(db: DbType, config?: MigrationConfig) {
  try {
    pinoLogger.info("Applying migrations...");
    await migrate(
      db,
      config ?? {
        migrationsFolder: "./src/migrations",
      },
    );
    pinoLogger.info("Migrations applied successfully");
  } catch (err) {
    pinoLogger.error(err, "Error applying migrations");
    process.exit(1);
  }
}
