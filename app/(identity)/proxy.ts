import {NextRequest, NextResponse} from "next/server";
import auth from "@/lib/auth/auth";
import {headers} from "next/headers";

export default async function authProxy(request: NextRequest) {
    const {pathname} = request.nextUrl;

    let defaultPathname = pathname;
    if (!(defaultPathname.length - 1)) {
        defaultPathname = '/sign-in'
    }

    if (pathname.startsWith("/setup-workspace")) {
        const org = await auth.api.getOrganization({headers: await headers()});
        if (org) {
            return NextResponse.rewrite(new URL(`/settings/${org.slug}`));
        }
    }

    return NextResponse.rewrite(new URL(`/auth${defaultPathname}`, request.url))
}