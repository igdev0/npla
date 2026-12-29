import {PropsWithChildren} from "react";
import Navbar from "@/app/features/navbar";

export default function MarketingLayout(props: PropsWithChildren) {
    return (
        <main className="w-full h-dvh">
            <Navbar/>
            {props.children}
        </main>
    )
}