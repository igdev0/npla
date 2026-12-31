ALTER TABLE "user_preference" RENAME COLUMN "userId" TO "user_id";--> statement-breakpoint
ALTER TABLE "user_preference" RENAME COLUMN "activeOrg" TO "active_org_id";--> statement-breakpoint
ALTER TABLE "user_preference" RENAME COLUMN "updatedAt" TO "updated_at";--> statement-breakpoint
ALTER TABLE "user_preference" ADD COLUMN "id" text;--> statement-breakpoint
ALTER TABLE "user_preference" ADD PRIMARY KEY ("id");--> statement-breakpoint
ALTER TABLE "user_preference" ALTER COLUMN "active_org_id" SET NOT NULL;