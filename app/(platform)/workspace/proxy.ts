import {NextRequest, NextResponse} from "next/server";

/**
 *
 * @param request Next Request
 * @param slug the user workspace subdomain
 */
export default async function workspaceProxy(request:NextRequest, slug: string) {
    const {pathname} = request.nextUrl;
    if (pathname === '/') {
        return NextResponse.rewrite(new URL(`/workspace/${slug}`, request.url));
    }
}