import {PropsWithChildren} from "react";
import {useParams, useRouter} from "next/navigation";
import {NavigateFn} from "@better-auth-ui/core";
import {AuthProvider} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import {organizationPlugin} from "@better-auth-ui/core/plugins/organization";
import {urls} from "@/lib/urls";

export default function AppAuthProvider(props: PropsWithChildren) {
    const router = useRouter();
    const {slug} = useParams<{slug: string}>();
    const onNavigate: NavigateFn = ({to, replace}) => {
        if (replace) {
            router.replace(to)
        } else {
            router.push(to)
        }
    }

    return (

        <AuthProvider authClient={authClient} navigate={onNavigate} redirectTo={urls.tenant(slug)} plugins={[
            organizationPlugin({
                slug
            }),

        ]}>
            {props.children}
        </AuthProvider>
    )
}