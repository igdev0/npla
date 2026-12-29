import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink, NavigationMenuList
} from "@ui-sdk/react/navigation-menu";
import Link from "next/link";
import {createHref} from "@/lib/utils";
import {NavigationBrandLink} from "@/lib/ui/brand/parts";

export default function Navbar() {
    return (
        <NavigationMenu>
            <NavigationBrandLink>
                Npla
            </NavigationBrandLink>
            <NavigationMenuList>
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
        </NavigationMenu>
    )
}