"use client"
import {useParams} from "next/navigation";

export default function SubDomainPage() {
    const {subdomain} = useParams<{subdomain: string}>();
    return (
        <div>
            <h1>Hello from {subdomain}</h1>
        </div>
    )
}