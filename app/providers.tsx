"use client"
import {PropsWithChildren, Suspense} from "react";
import {QueryClientProvider} from "@tanstack/react-query";
import {queryClient} from "@/lib/query-client";
import AppAuthProvider from "@/app/features/auth-provider/auth-provider";


export default function Providers(props: PropsWithChildren) {
    return (
        <Suspense fallback={<span>Providers loading...</span>}>
            <AppAuthProvider>
                <QueryClientProvider client={queryClient}>
                    {props.children}
                </QueryClientProvider>
            </AppAuthProvider>
        </Suspense>
    )
}