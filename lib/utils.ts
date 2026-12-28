import env from "@/lib/env";

export const protocol =
    process.env.NODE_ENV === 'production' ? 'https' : 'http';
export const rootDomain =
    env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';