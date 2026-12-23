import { Hono } from "hono";
import { authModule } from "../module/auth.module";
import {
  endpointAccessMiddleware,
  HttpMethod,
} from "../middleware/authMiddleware";
import { Role } from "../../db/enums/role";

export const authRoutes = () => {
  const app = new Hono();
  const { authService } = authModule();

  app.post("/register", async (c) => {
    const response = await authService.register(await c.req.json());
    return c.json(response, 201);
  });

  app.post("/login", async (c) => {
    const response = await authService.login(await c.req.json());
    return c.json(response, 200);
  });

  app.get("/validate-token/:token", async (c) => {
    const token = c.req.param("token");
    const payload = await authService.validateToken(token);
    return c.json(payload);
  });

  app.use("/test-auth", async (c, next) => {
    return await endpointAccessMiddleware(
      c,
      next,
      [Role.USER],
      [HttpMethod.GET],
    );
  });

  app.get("test-auth", async (c) => {
    return c.json({ message: "Authenticated" }, 200);
  });

  return app;
};
