import LoginForm from "@/app/features/login-form/login-form";

export default function SignInPage() {
    return (
        <div className="container gap-9 h-full">
            <LoginForm/>
            <div className="bg-indigo-50 dark:bg-neutral-900 w-full h-full"/>
        </div>
    )
}