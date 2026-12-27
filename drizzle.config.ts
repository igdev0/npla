import { defineConfig } from 'drizzle-kit';
import env from "@/lib/env";

export default defineConfig({
    out: './migrations',
    dialect: 'postgresql',
    schema: "./lib/db/schema/*.ts",
    dbCredentials: {
        url: env.PG_DATABASE_URL,
    },
});