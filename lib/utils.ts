import env from "@/lib/env";

export const protocol =
    process.env.NODE_ENV === 'production' ? 'https' : 'http';
export const rootDomain = env.NEXT_PUBLIC_ROOT_DOMAIN;


export function createHref(path: string) {
    const [subdomain, ...rest] = path.split("/");
    const p = rest.join("/");
    return `${protocol}://${subdomain? subdomain+'.' : ''}${rootDomain}/${p}`
}