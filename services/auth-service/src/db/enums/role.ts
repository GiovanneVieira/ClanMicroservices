import { pgEnum } from "drizzle-orm/pg-core";

export enum Role {
  ADMIN = "admin",
  USER = "user",
  GUEST = "guest",
}

export const roleEnum = pgEnum("role", [Role.ADMIN, Role.USER, Role.GUEST]);
