import {Fragment} from "react";
import SignUpForm from "@/app/features/sign-up-form/sign-up-form";

export default function SignUpPage() {
    return (
        <Fragment>
            <SignUpForm/>
            <div className="bg-indigo-50 dark:bg-neutral-900 w-full h-full"/>
        </Fragment>
    )
}