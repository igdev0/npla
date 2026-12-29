import {betterAuth} from "better-auth";
import {drizzleAdapter} from "@better-auth/drizzle-adapter/relations-v2";
import db from "../db";
import env from "@/lib/env";

import * as authSchema from "@/lib/db/schema/auth"
import {admin, organization} from "better-auth/plugins";

const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
    },
    socialProviders: {
        github: {
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET,
        },
        google: {
            prompt: "select_account",
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
    },
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: authSchema
    }),
    trustedOrigins: [
        'http://auth.localhost:3000',
        'http://localhost:3000',
    ],
    plugins: [
        admin(),
        organization({
            allowUserToCreateOrganization: true,
        })
    ]
});

export default auth;