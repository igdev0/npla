"use client"
import {PropsWithChildren} from "react";
import AppAuthProvider from "@/app/features/auth-provider/auth-provider";

export default function SubdomainPageLayout(props: PropsWithChildren) {
    return (
        <>
            {props.children}
        </>
    )
}