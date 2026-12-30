import {NextRequest, NextResponse} from "next/server";
import {authClient} from "@/lib/auth/client";
import extractSubdomain from "@/lib/helpers/extract-subdomain";


export async function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl;
    const subdomain = extractSubdomain(request);
    if (subdomain) {
        if (['auth', 'app'].includes(subdomain)) {
            let defaultPathname = pathname;
            if (!(defaultPathname.length - 1) && subdomain === 'auth') {
                defaultPathname = '/sign-in'
            }

            if (subdomain === 'auth') {

            }

            return NextResponse.rewrite(new URL(`/${subdomain}${defaultPathname}`, request.url))
        }

        // Block access to admin page from subdomains
        if (pathname.startsWith('/admin')) {
            return NextResponse.redirect(new URL('/', request.url));
        }


        if (pathname.startsWith("/init-workspace")) {
            // const session = await authClient.getSession();
            const org = await authClient.organization.getOrganization({});
            if (org) {
                return NextResponse.rewrite(new URL("/settings/workspace"));
            }

            return NextResponse.next();
        }

        // For the root path on a subdomain, rewrite to the subdomain page
        if (pathname === '/') {
            return NextResponse.rewrite(new URL(`/workspace/${subdomain}`, request.url));
        }
    }

    // On the root domain, allow normal access
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all paths except for:
         * 1. /api routes
         * 2. /_next (Next.js internals)
         * 3. all root files inside /public (e.g. /favicon.ico)
         */
        '/((?!api|_next|[\\w-]+\\.\\w+).*)'
    ]
};