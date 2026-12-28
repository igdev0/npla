"use client";
import {useParams} from "next/navigation";

export default function SubDomainPage() {
    const params = useParams<{subdomain: string}>();
    return (
        <div>
            <h1>Hello from {params.subdomain}</h1>
        </div>
    )
}