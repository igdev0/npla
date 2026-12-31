"use client"
import {Field, FieldDescription, FieldError, FieldLabel} from "@ui-sdk/react/field";
import {Input} from "@ui-sdk/react/input";
import {SubmitEventHandler} from "react";
import {Button} from "@ui-sdk/react/button";
import {useSignUpEmail} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import {urls} from "@/lib/urls";

export default function SignUpForm() {
    const signUp = useSignUpEmail(authClient);
    const onSubmit:SubmitEventHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());

        await signUp.mutateAsync({
            email: data.email.toString(),
            name: data.email.toString(),
            password: data.password.toString(),
            callbackURL: urls.auth('/init-workspace')
        })
    }
    return (
        <form className="w-full max-w-100 flex flex-col gap-3" onSubmit={onSubmit}>
            <h1 className="text-5xl">Sign Up</h1>
            <p className="text-(--ui-muted-foreground)">Fill in this form with your credentials</p>
            <Field name="name">
                <FieldLabel>
                    Your Name
                </FieldLabel>
                <Input type="text" required minLength={1} placeholder="Your name"/>
                <FieldError/>
                <FieldDescription>
                    Please enter your name
                </FieldDescription>
            </Field>
            <Field name="email">
                <FieldLabel>
                    Your Email
                </FieldLabel>
                <Input type="email" required placeholder="your_email@domain.com"/>
                <FieldDescription>
                    Please enter your email
                </FieldDescription>
            </Field>
            <Field name="password">

                <FieldLabel>
                    Strong Password
                </FieldLabel>
                <Input type="password" placeholder="************"/>
            </Field>
            <div data-slot="button-group">
                <Button type="submit">
                    Submit
                </Button>
                <Button type="reset">
                    Reset
                </Button>
            </div>
        </form>
    )
}