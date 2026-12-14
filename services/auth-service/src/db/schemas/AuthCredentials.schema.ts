import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { Role, roleEnum } from "../enums/role";

export const authCredentials = pgTable("user_credentials", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  emailVerified: boolean("is_email_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date(Date.now())),
  role: roleEnum("role").default(Role.USER),
});

export type AuthCredentialsInsert = typeof authCredentials.$inferInsert;
export type AuthCredentialsSelect = typeof authCredentials.$inferSelect;
