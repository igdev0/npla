CREATE TABLE "user_preference" (
	"userId" text NOT NULL,
	"activeOrg" text,
	"theme" text NOT NULL,
	"updatedAt" date DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "user_preference" ADD CONSTRAINT "user_preference_userId_user_id_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE;