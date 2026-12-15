import { Hono } from "hono";
import { authModule } from "../module/auth.module";

export const authRoutes = () => {
  const app = new Hono();
  const { authService } = authModule();
  app.post("/register", async (c) => {
    const response = await authService.register(await c.req.json());
    return c.json(response);
  });
  return app;
};
