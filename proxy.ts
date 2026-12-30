import {NextRequest, NextResponse} from "next/server";
import {rootDomain} from "@/lib/vars";
import {authClient} from "@/lib/auth/client";

function extractSubdomain(request: NextRequest): string | null {
    const url = request.url;

    const host = request.headers.get('host') || '';
    const hostname = host.split(':')[0];
    // Local development environment
    if (url.includes('localhost') || url.includes('127.0.0.1')) {
        // Try to extract subdomain from the full URL
        const fullUrlMatch = url.match(/http:\/\/([^.]+)\.localhost/);
        if (fullUrlMatch && fullUrlMatch[1]) {
            return fullUrlMatch[1];
        }
        // Fallback to host header approach
        if (hostname.includes(`.${rootDomain.split(":")[0]}`)) {
            return hostname.split('.')[0];
        }

        return null;
    }

    // Production environment
    const [rootDomainFormatted] = rootDomain.split(':');

    // Handle preview deployment URLs (tenant---branch-name.vercel.app)
    if (hostname.includes('---') && hostname.endsWith('.vercel.app')) {
        const parts = hostname.split('---');
        return parts.length > 0 ? parts[0] : null;
    }

    // Regular subdomain detection
    const isSubdomain =
        hostname !== rootDomainFormatted &&
        hostname !== `www.${rootDomainFormatted}` &&
        hostname.endsWith(`.${rootDomainFormatted}`);

    return isSubdomain ? hostname.replace(`.${rootDomainFormatted}`, '') : null;
}

export async function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl;
    const subdomain = extractSubdomain(request);
    if (subdomain) {
        if (['auth', 'app'].includes(subdomain)) {
            let defaultPathname = pathname;
            if (!(defaultPathname.length - 1) && subdomain === 'auth') {
                defaultPathname = '/sign-in'
            }

            if(subdomain === 'auth') {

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