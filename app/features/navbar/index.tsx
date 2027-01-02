"use client";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink, NavigationMenuList
} from "@ui-sdk/react/navigation-menu";
import Link from "next/link";
import {urls} from "@/lib/urls";
import {useSession, useSignOut} from "@better-auth-ui/react";
import {authClient} from "@/lib/auth/client";
import {useRouter} from "next/navigation";
import {Avatar, AvatarImage} from "@ui-sdk/react/avatar";
import {Menu, MenuContent, MenuItem, MenuItemIcon, MenuTrigger} from "@ui-sdk/react/menu";
import {GraphStarIcon, LogOutIcon} from "lucide-react";

export default function Navbar() {
    const session = useSession(authClient);
    const signOut = useSignOut(authClient);
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut.mutateAsync({})
        router.push(urls.marketing());
    }
    return (
        <NavigationMenu className="flex justify-between p-3">
            <div className="container">
                <Link className="flex gap-2 no-underline" href={urls.marketing("/")}>
                    <GraphStarIcon/> <span>Npla</span>
                </Link>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuLink render={<Link href={urls.marketing("/home")}/>}>
                            Home
                        </NavigationMenuLink>
                    </NavigationMenuItem>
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
                    {
                        session.data?.user ? (
                            <>
                                <Menu>
                                    <MenuTrigger aria-label="Account Options" render={<Avatar className="rounded-full"/>}>
                                        <AvatarImage src={session.data.user?.image ?? ""}/>
                                    </MenuTrigger>
                                    <MenuContent align="end">
                                        <MenuItem value="logout" onClick={handleSignOut}>
                                            <MenuItemIcon><LogOutIcon/></MenuItemIcon>
                                            Sign out
                                        </MenuItem>
                                    </MenuContent>
                                </Menu>
                            </>
                        ) : <>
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
                        </>
                    }
                </NavigationMenuList>
            </div>
        </NavigationMenu>
    )
}