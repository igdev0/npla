import { defineConfig } from 'drizzle-kit';
import env from "@/lib/env";

export default defineConfig({
    out: './drizzle',
    schema: [
        "./lib/db/schema/projects.ts"
    ],
    dialect: 'postgresql',
    dbCredentials: {
        url: env.PG_DATABASE_URL,
    },
});