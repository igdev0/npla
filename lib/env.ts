import {createEnv} from "@t3-oss/env-nextjs";
import {z} from 'zod'

const env = createEnv({
    server: {
        DATABASE_URL: z.url(),
        GITHUB_CLIENT_ID: z.string(),
        GITHUB_CLIENT_SECRET: z.string(),
        GOOGLE_CLIENT_ID: z.string(),
        GOOGLE_CLIENT_SECRET: z.string(),
        BETTER_AUTH_SECRET: z.string(),
        NODE_ENV: z.string()
    },
    client: {
        NEXT_PUBLIC_ROOT_DOMAIN: z.string(),
        NEXT_PUBLIC_NODE_ENV: z.string()
    },
    runtimeEnv: {
        NEXT_PUBLIC_NODE_ENV: process.env.NODE_ENV??"development",
        NODE_ENV: process.env.NODE_ENV??"development",
        BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
        GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
        GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
        GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
        NEXT_PUBLIC_ROOT_DOMAIN: process.env.NEXT_PUBLIC_ROOT_DOMAIN,
        DATABASE_URL: process.env.DATABASE_URL,
    },

});
export default env;