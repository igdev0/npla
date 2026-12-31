"use client"
import {useParams} from "next/navigation";

export default function SubDomainPage() {
    const {subdomain} = useParams<{subdomain: string}>();
    return (
        <div>
            <h1>Hello {subdomain}</h1>
        </div>
    )
}