import {createEnv} from "@t3-oss/env-nextjs";
import {z} from 'zod'
import nextEnv from "@next/env"

nextEnv.loadEnvConfig(process.cwd());
const env = createEnv({
    server: {
        PG_DATABASE_URL: z.url()
    },
    client: {
        NEXT_PUBLIC_APP_DOMAIN: z.string(),
    },
    runtimeEnv: {
        NEXT_PUBLIC_APP_DOMAIN: process.env.NEXT_PUBLIC_APP_DOMAIN,
        PG_DATABASE_URL: process.env.PG_DATABASE_URL,
    },

});
export default env;