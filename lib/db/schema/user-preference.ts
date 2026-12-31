import {date, pgTable, text, uuid} from "drizzle-orm/pg-core";
import {user} from "./auth";
import {defineRelationsPart, InferSelectModel} from "drizzle-orm";
import {createInsertSchema} from "drizzle-orm/zod/schema";

export const userPreference = pgTable("user_preference", {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull().references(() => {
        return user.id;
    }, {onDelete: "cascade"}),
    activeOrgId: text('active_org_id'),
    theme: text('theme', {enum: ['system', 'light', 'dark']}).default('system'),
    updatedAt: date('updated_at').defaultNow(),
});

export const insertUserPreference = createInsertSchema(userPreference);


export type SelectUserPreference = InferSelectModel<typeof userPreference>;
export type InsertUserPreference = InferSelectModel<typeof userPreference>;

export const userPreferenceRelations = defineRelationsPart({userPreference, user}, (r) => ({
    userPreference: {
       user: r.one.user({
           from: r.userPreference.userId,
           to: r.user.id
       }),
    }
}))
