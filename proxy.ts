import {NextRequest, NextResponse} from "next/server";

export default function proxy(request: NextRequest) {
    const {nextUrl: {basePath, host, domainLocale, hostname}} = request;
    console.log(request.url);
}