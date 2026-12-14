import { defineConfig } from "drizzle-kit";
export default defineConfig({
  out: "./drizzle",
  schema: ["./src/db/schemas/*", "./src/db/enums/*"],
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
