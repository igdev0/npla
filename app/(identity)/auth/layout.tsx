"use client"
import {AuthProvider} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import {useRouter} from "next/navigation";
import {organizationPlugin} from "@better-auth-ui/core/plugins/organization";
import {NavigateFn} from "@better-auth-ui/core";
import {PropsWithChildren} from "react";


export default function Layout(props: PropsWithChildren) {
    const router = useRouter();

    const onNavigate: NavigateFn = ({to, replace}) => {
        if (replace) {
            router.replace(to)
        } else {
            router.push(to)
        }
    }

    return (

        <AuthProvider authClient={authClient} navigate={onNavigate} plugins={[
            organizationPlugin({
                slugPrefix: "@",
                slug: 'normalizedSlug',
            }),

        ]}>
            {props.children}
        </AuthProvider>
    )
}