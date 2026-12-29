import {authClient} from "@/lib/auth/client";
import {useSignInEmail} from "@better-auth-ui/react";
import {SubmitEventHandler} from "react";

export default function useLoginForm() {
    const signInEmail = useSignInEmail(authClient);
    const onSubmit: SubmitEventHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());

        await signInEmail.mutateAsync({
            email: data.email as string,
            password: data.password as string,
            rememberMe: data.rememberMe === "on",
        })
    }

    return {onSubmit, ...signInEmail}
}