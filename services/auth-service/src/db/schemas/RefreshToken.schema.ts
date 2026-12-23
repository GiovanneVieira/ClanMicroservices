import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { authCredentials } from "./AuthCredentials.schema";
import { AppDate } from "shared-pkg";
import { validateEnv } from "../../validation/validateEnv";

const env = await validateEnv();

export const refreshToken = pgTable("refresh_token", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => authCredentials.id),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").default(
    new AppDate(Date.now() + env.REFRESH_TOKEN_EXPIRATION).getDate(),
  ),
});

export type RefreshToken = typeof refreshToken.$inferSelect;
export type RefreshTokenInsert = typeof refreshToken.$inferInsert;
