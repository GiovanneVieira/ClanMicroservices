import { RedisClient } from "bun";
import { pinoLogger } from "shared-pkg";
import { redis } from "../";
import { validateEnv } from "../validation/validateEnv";

const env = await validateEnv();

export const startCache = async (url?: string) => {
  try {
    pinoLogger.info(`Starting Redis cache...`);
    const redis = new RedisClient(url ?? env.REDIS_URL);
    pinoLogger.info(`Redis cache has started successfully`);
    return redis;
  } catch (err) {
    pinoLogger.error(err, `Failed to start Redis cache`);
    process.exit(1);
  }
};

export class RedisService {
  constructor(private readonly redisClient: RedisClient) {}
  async set(key: string, value: string, ttlSeconds?: number) {
    const encryptedKey = `${key}:secret:${env.REDIS_SECRET}`;
    await this.redisClient.set(encryptedKey, value);
    if (ttlSeconds) {
      await this.redisClient.expire(encryptedKey, ttlSeconds);
    }
  }
  async get(key: string): Promise<string | null> {
    return await this.redisClient.get(`${key}:secret:${env.REDIS_SECRET}`);
  }
  getClient() {
    return this.redisClient;
  }
}

export const redisModule = () => {
  const redisService = new RedisService(redis);
  return {
    redisService,
  };
};
