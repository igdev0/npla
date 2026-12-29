"use client"
import {createParts} from "@ui-sdk/react/primitive";
import {navigationBrandLink} from "@/lib/ui/brand/index";

export const {Root: NavigationBrandLink} = createParts(navigationBrandLink, {root: "a"});