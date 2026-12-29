import {definePrimitive} from "@ui-sdk/core";

export type PanelVariant = "default" | "error" | "warning" | 'info';

export const panel = definePrimitive({
    name: "panel",
    state: () => ({}),
    api: () => ({}),
    slots: slot => ({
        root: slot<{ variant?: PanelVariant }, { variant: PanelVariant }>({
            props: {
                variant: 'string'
            },
            attrs: (_, context) => ({
                'data-variant': context.props.variant,
            })
        }),
        title: slot({}),
        description: slot({}),
    })
})