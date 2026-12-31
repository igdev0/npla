ALTER TABLE "user_preference" ALTER COLUMN "active_org_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_preference" ALTER COLUMN "theme" SET DEFAULT 'system';--> statement-breakpoint
ALTER TABLE "user_preference" ALTER COLUMN "theme" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "user_preference" ALTER COLUMN "id" SET DATA TYPE uuid USING "id"::uuid;--> statement-breakpoint
ALTER TABLE "user_preference" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();