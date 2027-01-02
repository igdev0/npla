import {render} from "react-email";
import sendgrid from "@sendgrid/mail";
import WelcomeEmail from "@/emails/templates/welcome";
import {urls} from "@/lib/urls";

sendgrid.setApiKey(process.env.SG_API_KEY as string);

export type SendEmailOptions = {
    from?: string;
    to: string;
}

export default async function sendEmail(props: SendEmailOptions) {
    const from = props.from??`noreply@${process.env.TWILIO_SENDER_DOMAIN}`
    const html = await render(<WelcomeEmail userName="Ianos" baseURL={urls.tenant('test')} />);
    const options = {
        from,
        to: props.to,
        subject: "Welcome",
        html,
    };

    return sendgrid.send(options);
}

