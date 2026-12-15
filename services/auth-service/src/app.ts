import { Hono } from "hono";
import { structuredLoggerMiddleware } from "shared-pkg";
import { httpExceptionHandler } from "shared-pkg";
import { authRoutes } from "./auth/routes/authRoutes";

export const createApp = () => {
  const app = new Hono().basePath("/auth-service");
  app.use(structuredLoggerMiddleware);

  app.get("/health", (c) => {
    return c.json({
      status: "ok",
    });
  });

  app.route("/", authRoutes());

  app.onError(httpExceptionHandler);

  return app;
};
