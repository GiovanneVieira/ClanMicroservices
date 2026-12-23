import { Hono } from "hono";
import { structuredLoggerMiddleware } from "shared-pkg";
import { httpExceptionHandler } from "shared-pkg";
import { authRoutes } from "./auth/routes/authRoutes";
import { authMiddleware } from "./auth/middleware/authMiddleware";
import { baseServicePath } from "./auth/routes";

export const createApp = async () => {
  const app = new Hono().basePath(baseServicePath);
  app.use(structuredLoggerMiddleware);
  app.use(authMiddleware);

  app.get("/health", (c) => {
    return c.json({
      status: "ok",
    });
  });

  app.route("/", authRoutes());

  app.onError(httpExceptionHandler);

  return app;
};
