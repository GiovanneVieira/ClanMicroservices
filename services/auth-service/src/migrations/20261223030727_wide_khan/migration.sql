ALTER TABLE "user_credentials" RENAME TO "auth_credentials";--> statement-breakpoint
ALTER TABLE "refresh_token" ALTER COLUMN "expires_at" SET DEFAULT '2026-12-30 00:07:23.371';