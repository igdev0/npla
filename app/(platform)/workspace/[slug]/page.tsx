"use client"
import {useParams, useRouter} from "next/navigation";
import {Button} from "@ui-sdk/react/button";
import {useSignOut} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import {urls} from "@/lib/urls";

export default function SubDomainPage() {
    const {subdomain} = useParams<{ subdomain: string }>();
    const router = useRouter()
    const signOut = useSignOut(authClient);

    const handleSignOut = async () => {
        await signOut.mutateAsync({callbackURL: urls.marketing()})
        router.push(urls.marketing());

    }
    return (
        <div>
            <h1>Hello {subdomain}</h1>
            <Button onClick={handleSignOut}>Sign Out</Button>
        </div>
    )
}