import {PropsWithChildren} from "react";

export default function SubdomainPageLayout(props: PropsWithChildren) {
    return (
        <>
            <>{props.children}</>
        </>
    )
}