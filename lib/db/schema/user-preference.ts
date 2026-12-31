import {date, pgTable, text} from "drizzle-orm/pg-core";
import {user} from "@/lib/db/schema/auth";
import {defineRelationsPart, InferSelectModel} from "drizzle-orm";
import {createInsertSchema} from "drizzle-orm/zod/schema";

export const userPreference = pgTable("user_preference", {
    userId: text().notNull().references(() => {
        return user.id;
    }, {onDelete: "cascade"}),
    activeOrg: text(),
    theme: text({enum: ['system', 'light', 'dark']}).notNull(),
    updatedAt: date().defaultNow(),
});

export const insertUserPreference = createInsertSchema(userPreference);


export type SelectUserPreference = InferSelectModel<typeof userPreference>;
export type InsertUserPreference = InferSelectModel<typeof userPreference>;

export const userPreferenceRelations = defineRelationsPart({userPreference, user}, (r) => ({
    user: {
        preferences: r.many.userPreference({
            from: r.user.id,
            to: r.userPreference.userId,
        })
    }
}))