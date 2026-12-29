"use client"
import {Field, FieldDescription, FieldLabel} from "@ui-sdk/react/field";
import {Input} from "@ui-sdk/react/input";
import {Button} from "@ui-sdk/react/button";
import {Checkbox, CheckboxIndicator} from "@ui-sdk/react/checkbox";
import Link from "next/link";
import {createHref} from "@/lib/utils";

export default function LoginForm() {
    const onSubmit = () => {

    }
    return (
        <form className="w-full max-w-100 flex flex-col gap-3" onSubmit={onSubmit}>
            <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input type="email" placeholder="youremail@domain.com" required/>
                <FieldDescription>We&#39;ll only use it for receipts.</FieldDescription>
            </Field>
            <Field name="password">
                <FieldLabel>Password</FieldLabel>
                <Input type="password" placeholder="*********" required/>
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
        </form>
    )
}