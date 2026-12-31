import {NextRequest, NextResponse} from "next/server";
import auth from "@/lib/auth/auth";
import {headers} from "next/headers";
import {APIError} from "better-auth";
import {urls} from "@/lib/urls";

/**
 *
 * @param request Next Request
 * @param slug the user workspace subdomain
 */
export default async function workspaceProxy(request: NextRequest, slug: string) {
    const {pathname} = request.nextUrl;
    try {
        const org = await auth.api.getOrganization({
            headers: await headers()
        });
    } catch (err) {
        if(err instanceof APIError) {
            return NextResponse.redirect(new URL(urls.marketing()));
        }
    }

    if (pathname === '/') {
        return NextResponse.rewrite(new URL(`/workspace/${slug}`, request.url));
    }
}