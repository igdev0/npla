"use client";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink, NavigationMenuList
} from "@ui-sdk/react/navigation-menu";
import Link from "next/link";
import {urls} from "@/lib/urls";

export default function Navbar() {

    return (
        <NavigationMenu className="flex justify-between p-3">
            <div className="container">
                <Link href={urls.marketing("/")}>
                    <strong>N</strong>pla
                </Link>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={urls.marketing("/about")}/>}>
                            About
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={urls.marketing("/pricing")}/>}>
                            Pricing
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={urls.auth("sign-up")}/>}>
                            Sign Up
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={urls.auth("sign-in")}/>}>
                            Sign In
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </div>
        </NavigationMenu>
    )
}