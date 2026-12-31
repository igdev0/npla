import {NextRequest, NextResponse} from "next/server";
import auth from "@/lib/auth/auth";
import {headers} from "next/headers";

export default async function authProxy(request: NextRequest) {
    const {pathname} = request.nextUrl;
    const session = await auth.api.getSession({headers: await headers()});

    let pathnameWithDefault = pathname;
    if (!(pathnameWithDefault.length - 1)) {
        pathnameWithDefault = '/sign-in'
    }

    if (session?.user) {
        const org = await auth.api.getOrganization({headers: await headers()});
        if (pathnameWithDefault.startsWith("/sign-in") || pathnameWithDefault.startsWith("/sign-up")) {
            const url = `/${org?.slug ? 'workspace' : 'auth'}/${org?.slug ?? "init-workspace"}`;
            return NextResponse.rewrite(new URL(url, request.url))
        }

        if (pathnameWithDefault.startsWith("/init-workspace")) {
            if (org) {
                return NextResponse.rewrite(new URL(`/settings/${org.slug}`));
            }
        }
    }


    return NextResponse.rewrite(new URL(`/auth${pathnameWithDefault}`, request.url))
}