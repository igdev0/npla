"use client";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink, NavigationMenuList
} from "@ui-sdk/react/navigation-menu";
import Link from "next/link";
import {createHref} from "@/lib/utils";

export default function Navbar() {

    return (
        <NavigationMenu className="flex justify-between p-3">
            <div className="container">
                <Link href={createHref("/home")}>
                    <strong>N</strong>pla
                </Link>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={createHref("/about")}/>}>
                            About
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={createHref("/pricing")}/>}>
                            Pricing
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={createHref("auth/sign-up")}/>}>
                            Sign Up
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={createHref("auth/sign-in")}/>}>
                            Sign In
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </div>
        </NavigationMenu>
    )
}