
import {definePrimitive} from "@ui-sdk/core";
const navigationBrandLink = definePrimitive({
    name: "brand-link",
    api: () => ({}),
    state: () => ({}),
    slots: slot => ({
        root: slot({
        })
    })
})
export {navigationBrandLink}