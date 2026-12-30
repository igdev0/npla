import env from "@/lib/env";

export const PROTOCOL = env.NEXT_PUBLIC_NODE_ENV === 'development' ? "http" : "https";

export function buildUrl(subdomain: string | null, path = "/"): string {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const host = subdomain ? `${subdomain}.${env.NEXT_PUBLIC_ROOT_DOMAIN}` : env.NEXT_PUBLIC_ROOT_DOMAIN;
    return `${PROTOCOL}://${host}${normalizedPath}`;
}