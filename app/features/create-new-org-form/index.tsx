"use client";
import {useCreateOrganization, useSetActiveOrganization} from "@better-auth-ui/react/plugins/organization";
import {authClient} from "@/lib/auth/client";
import {Field, FieldDescription, FieldLabel} from "@ui-sdk/react/field";
import {Input, InputGroup} from "@ui-sdk/react/input";
import {SubmitEventHandler, useState} from "react";
import {
    FileInput, FileInputDropzone, FileInputOptions, FileInputTrigger,
} from "@ui-sdk/react/file-input";
import {faker} from "@faker-js/faker";
import {Button} from "@ui-sdk/react/button";
import {
    ImageCropper,
    ImageCropperHandle,
    ImageCropperImage,
    ImageCropperSelection,
    ImageCropperViewport
} from "@ui-sdk/react/image-cropper";
import {useRouter} from "next/navigation";
import {urls} from "@/lib/urls";
import {LoadingIcon} from "next/dist/next-devtools/dev-overlay/icons/loading-icon";
import {RectangleCircle} from "lucide-react";

export default function CreateNewOrgForm() {
    const createOrg = useCreateOrganization(authClient);
    const activateOrg = useSetActiveOrganization(authClient);
    const [preview, setPreview] = useState("/vercel.svg");
    const [defaultWorkspaceName, setWorkspaceName] = useState(() => faker.internet.domainWord());
    const router = useRouter();
    const onSubmit: SubmitEventHandler = async (event) => {
        event.preventDefault();
        const data = new FormData(event.target);
        const name = data.get("name")?.toString();
        if (!name) {
            throw new Error("No name provided")
        }

        const org = await createOrg.mutateAsync({
            name,
            logo: preview,
        })
        await activateOrg.mutateAsync({
            organizationId: org.id
        })
        router.push(urls.tenant(org.slug));
    }

    const generateWorkspaceName = () => {
        setWorkspaceName(faker.internet.domainName())
    }

    const onValueChange: FileInputOptions['onValueChange'] = (files) => {
        setPreview(URL.createObjectURL(files[0]));
    }
    return (
        <form className="max-w-200 mx-auto flex flex-col gap-6" onSubmit={onSubmit}>
            <h1 className="text-5xl mb-6">Create workspace.</h1>
            <Field className="w-96" name="name">
                <FieldLabel>
                    Workspace name
                </FieldLabel>
                <FieldDescription>
                    This will be used as a subdomain in your URL
                </FieldDescription>
                <InputGroup>
                    <Input defaultValue={defaultWorkspaceName} type="text" placeholder="e.g: google"/>
                    <Button onClick={generateWorkspaceName}>
                        <RectangleCircle/>
                    </Button>
                </InputGroup>
            </Field>
            <Field name="logo">
                <FieldLabel>
                    Workspace logo
                </FieldLabel>
                <FieldDescription>
                    You can change this later in settings.
                </FieldDescription>
                <FileInput onValueChange={onValueChange}>
                    {
                        () => {
                            return (
                                <FileInputTrigger render={<FileInputDropzone/>}>
                                    <ImageCropper aria-label="Workspace logo"
                                                  className="size-32"
                                                  shape="rectangle"
                                                  minWidth={50}
                                                  minHeight={50}
                                                  src={preview}
                                                  aspectRatio={1}>
                                        <ImageCropperViewport>
                                            <ImageCropperImage className="size-full" alt="Your workspace logo"/>
                                            <div className="opacity-50 hover:opacity-100 transition-all">
                                                <ImageCropperSelection/>
                                                <ImageCropperHandle position="ne"/>
                                                <ImageCropperHandle position="nw"/>
                                                <ImageCropperHandle position="sw"/>
                                                <ImageCropperHandle position="se"/>
                                                <ImageCropperHandle position="n"/>
                                                <ImageCropperHandle position="e"/>
                                                <ImageCropperHandle position="w"/>
                                                <ImageCropperHandle position="s"/>
                                            </div>

                                        </ImageCropperViewport>
                                    </ImageCropper>
                                </FileInputTrigger>
                            )
                        }
                    }
                </FileInput>
            </Field>
            <div data-slot="button-group">
                <Button type="submit">
                    Submit
                </Button>
                <Button>
                    Reset
                </Button>
            </div>
        </form>
    )
}
