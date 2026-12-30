import {PropsWithChildren} from "react";
import Navbar from "@/app/features/navbar";

export default function MarketingLayout(props: PropsWithChildren) {
    return (
        <main className="w-full h-dvh">
            <Navbar/>
            <div className="h-[calc(100%-70px)]">
                {props.children}
            </div>
        </main>
    )
}