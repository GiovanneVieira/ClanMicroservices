import { pinoLogger } from "shared-pkg";
import { z } from "zod";

export const envSchema = z.object({
  ENVIRONMENT: z.enum(["development", "production"], {
    error: "Environment must be either 'development' or 'production'",
  }),
  PORT: z
    .string()
    .refine(
      (val) => {
        const portParsed = parseInt(val);
        return !isNaN(portParsed) && portParsed > 0 && portParsed < 65536;
      },
      {
        error:
          "Port must be a string representing a number between 1 and 65535",
      },
    )
    .transform((val) => parseInt(val))
    .default(3001),
  DATABASE_URL: z
    .url({
      error: "Db url must be a valid URL",
    })
    .startsWith("postgresql://"),
  REDIS_URL: z
    .url({
      error: "Redis url must be a valid URL",
    })
    .startsWith("redis://"),
  REDIS_SECRET: z.string().min(32, {
    error: "Redis secret should be at least 32 characters long",
  }),
  REFRESH_TOKEN_EXPIRATION: z
    .string()
    .refine(
      (val) => {
        const expirationParsed = parseInt(val);
        return (
          !isNaN(expirationParsed) &&
          expirationParsed > 0 &&
          expirationParsed % 1000 === 0
        );
      },
      {
        error:
          "Expiration must be a string representing a positive number in milliseconds",
      },
    )
    .transform((val) => parseInt(val))
    .default(60 * 60 * 24 * 7),
  ACCESS_TOKEN_EXPIRATION: z
    .string()
    .refine(
      (val) => {
        const expirationParsed = parseInt(val);
        return (
          !isNaN(expirationParsed) &&
          expirationParsed > 0 &&
          expirationParsed % 1000 === 0
        );
      },
      {
        error:
          "Expiration must be a string representing a positive number in milliseconds",
      },
    )
    .transform((val) => parseInt(val))
    .default(60 * 15),
  JWT_TOKEN_SECRET: z.string().min(32, {
    error: "JWT secret should be at least 32 characters long",
  }),
});

export const validateEnv = async () => {
  const result = await envSchema.safeParseAsync(process.env);
  if (!result.success) {
    pinoLogger.error(
      z.treeifyError(result.error),
      "Environment validation failed",
    );
    process.exit(1);
  }
  return result.data;
};
