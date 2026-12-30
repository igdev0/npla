"use client"
import {PropsWithChildren} from "react";
import {QueryClientProvider} from "@tanstack/react-query";
import {queryClient} from "@/lib/query-client";

export default function Providers(props: PropsWithChildren) {

    return (
        <QueryClientProvider client={queryClient}>
            {props.children}
        </QueryClientProvider>
    )
}