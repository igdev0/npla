export function createHref(path: string) {
    // Keep this helper safe to import from both client and server modules.
    // Only public, statically inlined environment values belong in this module.
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
    const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN;

    if (!rootDomain) {
        throw new Error("NEXT_PUBLIC_ROOT_DOMAIN must be set to create an href");
    }

    // A leading slash means a route on the root domain. Without one, the first
    // segment is treated as a subdomain (for example, "auth/sign-in").
    const isRootDomainPath = path.startsWith("/");
    const [firstSegment, ...rest] = path.split("/");
    const subdomain = isRootDomainPath ? "" : firstSegment;
    const route = isRootDomainPath ? path.slice(1) : rest.join("/");

    return `${protocol}://${subdomain ? `${subdomain}.` : ""}${rootDomain}/${route}`;
}
