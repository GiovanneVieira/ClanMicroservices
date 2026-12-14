import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { authCredentials } from "./AuthCredentials.schema";

export const refreshToken = pgTable("refresh_token", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => authCredentials.id),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").default(
    new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
  ),
});
