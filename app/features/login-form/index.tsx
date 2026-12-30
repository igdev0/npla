
"use client"
import {Field, FieldDescription, FieldLabel} from "@ui-sdk/react/field";
import {Input} from "@ui-sdk/react/input";
import {Button} from "@ui-sdk/react/button";
import {Checkbox, CheckboxIndicator} from "@ui-sdk/react/checkbox";
import Link from "next/link";
import {createHref} from "@/lib/utils";
import {useSignInSocial} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import useLoginForm from "@/app/features/login-form/use-login-form";
import {Panel, PanelDescription, PanelTitle} from "@/lib/ui/panel/parts";
import {PasswordInput, PasswordInputControl, PasswordInputToggle} from "@ui-sdk/react/password-input";
import {EyeIcon, EyeOffIcon} from "lucide-react";

export default function LoginForm() {
    const loginForm = useLoginForm();
    const signInSocial = useSignInSocial(authClient);

    return (
        <form className="w-full max-w-100 flex flex-col gap-3" onSubmit={loginForm.onSubmit}>
            {
                loginForm.error && (

                    <Panel variant="error">
                        <PanelTitle>{loginForm.error.statusText}</PanelTitle>
                        <PanelDescription>
                            {loginForm.error?.error?.message}
                        </PanelDescription>
                    </Panel>
                )
            }
            <h1 className="text-5xl">Login</h1>
            <p className="text-(--ui-muted-foreground)">Fill in this form with your credentials</p>
            <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input type="email" placeholder="youremail@domain.com" required/>
                <FieldDescription>We&#39;ll only use it for receipts.</FieldDescription>
            </Field>
            <Field name="password">
                <FieldLabel>Password</FieldLabel>
                <PasswordInput>
                    <PasswordInputControl placeholder="*************"/>
                    <PasswordInputToggle aria-label="Show password">
                        {(state) =>
                            state.visible ? (
                                <EyeOffIcon aria-hidden="true" />
                            ) : (
                                <EyeIcon aria-hidden="true" />
                            )
                        }
                    </PasswordInputToggle>
                </PasswordInput>
                <FieldDescription>Make it secure </FieldDescription>
            </Field>
            <Field name="rememberMe">
                <FieldLabel><Checkbox><CheckboxIndicator/></Checkbox> Remember me</FieldLabel>
            </Field>
            <div data-slot="button-group">
                <Button type="submit">
                    Login
                </Button>
                <Button render={<Link href={createHref("/auth/sign-up")}/>} type="submit">
                    Sign Up
                </Button>
            </div>
            <p className="text-(--ui-muted-foreground) text-center mt-6">Forgot your password? <Link
                href={createHref("/auth/reset-password")}>Reset password</Link></p>
            <p className="text-(--ui-muted-foreground) text-center">Or</p>
            <Button type="button" onClick={() => signInSocial.mutateAsync({provider: "google"})}>
                Sign in with Google
            </Button>
            <Button type="button" onClick={() => signInSocial.mutateAsync({provider: "github"})}>
                Sign in with Github
            </Button>
        </form>
    )
}