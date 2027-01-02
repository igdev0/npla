import {betterAuth} from "better-auth";
import {drizzleAdapter} from "@better-auth/drizzle-adapter/relations-v2";
import db from "../db/db";
import env from "../env";
import * as authSchema from '../db/schema/auth'
import {admin, organization} from "better-auth/plugins";
import {nextCookies} from "better-auth/next-js";
import {protocol} from "../vars";
import {userPreference} from "../db/schema/user-preference";
import {eq} from "drizzle-orm";
import sendEmail from "@/lib/email/send";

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
    user: {
        additionalFields: {
            preference: {
                type: "string",
                defaultValue: null
            }
        }
    },
    databaseHooks: {
        user: {
            create: {
                async after(data) {
                    // initialize preferences entry
                    await db.insert(userPreference).values({
                        userId: data.id,
                        activeOrgId: null
                    });

                    void sendEmail({
                        to: data.email,
                    })
                }
            }
        },
        session: {
            create: {
                before: async (session) => {
                    const result = await db.query.userPreference.findFirst({
                        where: {userId: session.userId},
                        columns: {activeOrgId: true}
                    })
                    if (!result?.activeOrgId) return;

                    await db.update(authSchema.session)
                        .set({activeOrganizationId: result.activeOrgId})
                        .where(eq(authSchema.session.id, session.id));
                }
            }
        }
    },
    plugins: [
        admin(),
        organization({
            allowUserToCreateOrganization: true,
            organizationHooks: {
                async afterCreateOrganization(data) {
                    await db.update(userPreference).set({
                        activeOrgId: data.organization.id
                    }).where(eq(userPreference.userId, data.user.id));
                }
            }
        }),
        nextCookies()
    ]
});

export default auth;
