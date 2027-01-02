import {NextRequest, NextResponse} from "next/server";
import extractSubdomain from "@/lib/helpers/extract-subdomain";
import authProxy from "@/app/(identity)/proxy";
import workspaceProxy from "@/app/(platform)/workspace/proxy";

const KNOWN_SUBDOMAINS = {
    auth: "auth",
    admin: "admin",
    settings: "settings",
} as const;

export type KnownSubdomainType = typeof KNOWN_SUBDOMAINS[keyof typeof KNOWN_SUBDOMAINS];


export async function proxy(request: NextRequest) {
    const subdomain = extractSubdomain(request);

    if(!subdomain) {
        return NextResponse.rewrite(new URL('/home', request.url));
    }

    switch (subdomain) {
        case "auth":
            return authProxy(request);
        default:
            return workspaceProxy(request, "org-slug")
    }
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