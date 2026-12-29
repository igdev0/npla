import {Field, FieldDescription, FieldLabel} from "@ui-sdk/react/field";
import {Input} from "@ui-sdk/react/input";

export default function LoginForm() {
    const onSubmit = () => {

    }
    return (
        <form onSubmit={onSubmit}>
            <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input type="email" required/>
                <FieldDescription>We&#39;ll only use it for receipts.</FieldDescription>
            </Field>
            <Field name="password">
                <FieldLabel>Email</FieldLabel>
                <Input type="password" required/>
                <FieldDescription>Please include chars</FieldDescription>
            </Field>
        </form>
    )
}