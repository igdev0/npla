import {NextRequest, NextResponse} from "next/server";
import auth from "@/lib/auth/auth";
import {headers} from "next/headers";
import {urls} from "@/lib/urls";

export default async function authProxy(request: NextRequest) {
    const {pathname} = request.nextUrl;
    const session = await auth.api.getSession({headers: await headers()});

    let pathnameWithDefault = pathname;
    if (!(pathnameWithDefault.length - 1)) {
        pathnameWithDefault = '/sign-in'
    }

    if (session?.user) {
        const org = await auth.api.getOrganization({
            headers: await headers(),
            query: {organizationId: session.session.activeOrganizationId ?? undefined}
        });
        if (pathnameWithDefault.startsWith("/sign-in") || pathnameWithDefault.startsWith("/sign-up")) {
            if (org) {
                return NextResponse.rewrite(new URL(`/workspace/${org.slug}`, request.url))
            }
            return NextResponse.redirect(new URL('/init-workspace', request.url))
        }

        if (pathnameWithDefault.startsWith("/init-workspace")) {
            if (org) {
                return NextResponse.redirect(new URL(urls.tenant(org.slug)));
            }
        }
    }


    return NextResponse.rewrite(new URL(`/auth${pathnameWithDefault}`, request.url))
}