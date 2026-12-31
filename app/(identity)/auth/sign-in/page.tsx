import LoginForm from "@/app/features/login-form/login-form";
import {Fragment} from "react";

export default function SignInPage() {
    return (
        <Fragment>
            <LoginForm/>
            <div className="bg-indigo-50 dark:bg-neutral-900 w-full h-full"/>
        </Fragment>
    )
}