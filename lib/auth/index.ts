import {betterAuth} from "better-auth";
import {drizzleAdapter} from "@better-auth/drizzle-adapter/relations-v2";
import db from "../db";
import env from "@/lib/env";

export const auth = betterAuth({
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
            prompt: "select_account consent",
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
    },
    database: drizzleAdapter(db, {
        provider: "pg", // or "pg" or "mysql"
    }),
});