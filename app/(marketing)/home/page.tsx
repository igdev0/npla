import {Button} from "@ui-sdk/react/button";

export default function HomePage() {
    return (
        <div data-slot="container">
            <header className="h-200 flex border items-center text-center justify-center flex-col w-full">
                <h1 className="text-6xl font-semibold">Building web tools<br/> for you and your agents</h1>
                <p className="mt-4 text-2xl text-(--ui-muted-foreground)">
                    We&#39;re a small creative company offering, vibe services.
                </p>
                <div data-slot="button-group" className="max-w-fit mt-4">
                    <Button>Lets chat</Button>
                    <Button>Get offer</Button>
                </div>
            </header>
        </div>
    )
}