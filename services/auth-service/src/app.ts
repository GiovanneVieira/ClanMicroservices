import { Hono } from "hono";
import { structuredLoggerMiddleware } from "shared";

export const createApp = () => {
  const app = new Hono();
  app.use(structuredLoggerMiddleware);

  app.get("/health", (c) => {
    return c.json({
      status: "ok",
    });
  });
  
  return app;
};
