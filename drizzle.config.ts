import {defineConfig} from 'drizzle-kit';
import {configDotenv} from "dotenv";

const env = !process.env.NODE_ENV || process.env.NODE_ENV === 'development' ? `local` : ''
const filename = `.env.${env}`;
configDotenv({
    path: filename
})

export default defineConfig({
    out: './migrations',
    dialect: 'postgresql',
    schema: "./lib/db/schema/*.ts",
    dbCredentials: {
        url: process.env.DATABASE_URL as string,
    },
});