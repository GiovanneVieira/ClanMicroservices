import { Pool } from "pg";
import { pinoLogger } from "shared-pkg";
import { userRefreshTokenRelation } from "../db/relations/AuthRefreshToken.relation";
import { drizzle } from "drizzle-orm/node-postgres";
import { PostgreSqlContainer } from "@testcontainers/postgresql";
import { RedisContainer } from "@testcontainers/redis";
import { RedisClient } from "bun";
import { applyMigrations } from "../db";

export const startTestPgContainer = async () => {
  try {
    const pgContainer = new PostgreSqlContainer("postgres:18-alpine").start();
    return pgContainer;
  } catch (err) {
    pinoLogger.error(err, "Error starting the PostgreSQL container");
    process.exit(1);
  }
};

export const startTestRedisContainer = async () => {
  try {
    const redisContainer = new RedisContainer("redis:8-alpine").start();
    return redisContainer;
  } catch (err) {
    pinoLogger.error(err, "Error starting the Redis container");
  }
};

export const startTestDb = async (url: string) => {
  try {
    pinoLogger.info("Starting Test DB pool...");
    const pool = new Pool({
      connectionString: url,
      idleTimeoutMillis: 5000,
    });

    await pool.connect();

    pinoLogger.info("Test DB pool started successfully");

    pinoLogger.info("Connecting to the test database...");
    const db = drizzle({
      client: pool,
      relations: userRefreshTokenRelation,
    });

    await db.execute("select 1");
    pinoLogger.info("Connected to the test database successfully");

    return db;
  } catch (err) {
    pinoLogger.error(err, "Error starting the test database");
    process.exit(1);
  }
};

export const applyTestMigrations = applyMigrations;

export const startTestCache = async (url: string) => {
  try {
    pinoLogger.info(`Starting Test Redis cache...`);
    const redis = new RedisClient(url);
    await redis.connect();
    pinoLogger.info(`Test Redis cache has started successfully`);
    return redis;
  } catch (err) {
    pinoLogger.error(err, `Failed to start Test Redis cache`);
    process.exit(1);
  }
};
