import {betterAuth} from "better-auth";
import {drizzleAdapter} from "@better-auth/drizzle-adapter/relations-v2";
import db from "../db/db";
import env from "@/lib/env";

import * as authSchema from "@/lib/db/schema/auth"
import {admin, organization} from "better-auth/plugins";
import {nextCookies} from "better-auth/next-js";
import {protocol} from "@/lib/vars";

const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;

const auth = betterAuth({
    baseURL: {
        allowedHosts: [
            env.NEXT_PUBLIC_ROOT_DOMAIN,
            `*.${env.NEXT_PUBLIC_ROOT_DOMAIN}`
        ],
        protocol
    },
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
    secret: env.BETTER_AUTH_SECRET,
    session: {
        expiresIn: SESSION_MAX_AGE_SECONDS,
        disableSessionRefresh: true,
        cookieCache: {
            enabled: true,
            maxAge: SESSION_MAX_AGE_SECONDS,
            refreshCache: false,
            strategy: "jwe",
        },
    },
    advanced: {
        crossSubDomainCookies: {
            enabled: true,
            domain: env.NEXT_PUBLIC_ROOT_DOMAIN.split(":")[0]
        },
    },
    plugins: [
        admin(),
        organization({
            allowUserToCreateOrganization: true,
        }),
        nextCookies()
    ]
});

export default auth;
