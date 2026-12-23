CREATE TYPE "role" AS ENUM('admin', 'user', 'guest');--> statement-breakpoint
CREATE TABLE "user_credentials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"email" text NOT NULL UNIQUE,
	"password" text NOT NULL,
	"is_email_verified" boolean DEFAULT false,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"role" "role" DEFAULT 'user'::"role"
);
--> statement-breakpoint
CREATE TABLE "refresh_token" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"user_id" uuid NOT NULL,
	"token" text NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now(),
	"expires_at" timestamp DEFAULT '2026-12-29 20:12:23.125'
);
--> statement-breakpoint
ALTER TABLE "refresh_token" ADD CONSTRAINT "refresh_token_user_id_user_credentials_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user_credentials"("id");