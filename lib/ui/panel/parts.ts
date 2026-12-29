import {createParts} from "@ui-sdk/react/primitive";
import {panel} from "@/lib/ui/panel/panel";
import "./panel.css"

export const {Root: Panel, Title: PanelTitle, Description: PanelDescription} = createParts(panel, {
    root: "div",
    title: "h1",
    description: "p"
});