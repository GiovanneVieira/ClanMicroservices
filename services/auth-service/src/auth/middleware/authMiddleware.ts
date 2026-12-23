import { Context, Next } from "hono";
import { authModule } from "../module/auth.module";
import { Role } from "../../db/enums/role";
import { Permissions, publicRoutes } from "../routes";

export enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}
const allRoles: Role[] = [Role.ADMIN, Role.USER, Role.GUEST];
const allMethods: HttpMethod[] = [
  HttpMethod.GET,
  HttpMethod.POST,
  HttpMethod.PUT,
  HttpMethod.DELETE,
  HttpMethod.PATCH,
];

const isRoutePublic = (path: string): boolean => {
  for (const route of publicRoutes) {
    if (path.startsWith(route)) {
      return true;
    }
  }
  return false;
};

export const authMiddleware = async (c: Context, next: Next) => {
  if (isRoutePublic(c.req.path)) {
    return await next();
  }

  const { authService } = await authModule();
  const authHeader = c.req.header("Authorization");
  if (!authHeader) {
    return c.json({ message: "Unauthenticated" }, 401);
  }

  if (!authHeader.startsWith("Bearer ")) {
    return c.json({ message: "Unauthenticated" }, 401);
  }

  const token = authHeader.substring(7);
  const { sub } = await authService.validateToken(token);

  if (!sub) {
    return c.json({ message: "Unauthenticated" }, 401);
  }

  const user = await authService.getUserById(sub);

  c.set("user", user);
  await next();
};

export const endpointAccessMiddleware = async (
  c: Context,
  next: Next,
  allowedRoles: Role[],
  methods: HttpMethod[] = allMethods,
) => {
  const user = await c.get("user");
  const permissions = new Permissions(user.role).getPermissions();
  if (!user) {
    return c.json({ message: "Unauthenticated" }, 401);
  }

  if (!permissions.some((role) => allowedRoles.includes(role))) {
    return c.json({ message: "Unauthorized" }, 403);
  }

  if (!methods.includes(c.req.method as HttpMethod)) {
    {
      return c.json({ message: "Method Not Allowed" }, 405);
    }
  }

  return await next();
};
