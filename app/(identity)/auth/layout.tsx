"use client"
import {PropsWithChildren} from "react";


export default function Layout(props: PropsWithChildren) {
    return (
        <div className="container gap-9 h-full">
            {props.children}
        </div>
    )
}