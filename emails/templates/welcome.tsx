import {Html, Button, Heading, Body, Section, Text, Head, Font} from "react-email"

export interface WelcomeEmailProps {
    baseURL?: string;
    userEmail?: string;
    userName: string;
}

export default function WelcomeEmail(props: WelcomeEmailProps) {
    return (
        <Html lang="en">
            <Head>
                <Font
                    fontFamily="Roboto"
                    fallbackFontFamily="Verdana"
                    webFont={{
                        url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
                        format: "woff2",
                    }}
                    fontWeight={400}
                    fontStyle="normal"
                />
            </Head>
            <Body lang="en">
                <Section>
                    <Heading>Welcome to npla!</Heading>
                    <Text>{props.userName}, we&#39;re glad you&#39;re here.</Text>
                    <Button>Click me</Button>
                </Section>
            </Body>
        </Html>
    )
}