import { pino } from "pino";
import { structuredLogger } from "@hono/structured-logger";

const createPinoLogger = () => {
  return pino({
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
      },
    },
  });
};

const createStructuredLogger = () => {
  const logger = createPinoLogger();
  return structuredLogger({
    createLogger: () => logger.child({}),
    onRequest: (logger, c) => {
      return logger.info(
        {
          method: c.req.method,
          path: c.req.path,
        },
        "Incoming request",
      );
    },
    onResponse: (logger, c, elapsedMs) => {
      return logger.info(
        {
          method: c.req.method,
          path: c.req.path,
          status: c.res.status,
          elapsedMs,
        },
        "Request completed",
      );
    },
    onError: (logger, err, c) => {
      return logger.error(
        {
          method: c.req.method,
          path: c.req.path,
          status: c.res.status,
          error: {
            name: err.name,
            message: err.message,
            cause: err.cause,
            stack: err.stack,
          },
        },
        "Request error",
      );
    },
  });
};

export const pinoLogger = createPinoLogger();
export const structuredLoggerMiddleware = createStructuredLogger();
