
import {buildUrl} from "@/lib/utils";

export const urls = {
    marketing: (path = "/") => buildUrl(null, path),
    auth: (path = "/") => buildUrl("auth", path),
    tenant: (slug: string, path = "/") => buildUrl(slug, path),
};