"use client";
import {useCreateOrganization} from "@better-auth-ui/react/plugins/organization";
import {authClient} from "@/lib/auth/client";
import {Field, FieldDescription, FieldLabel} from "@ui-sdk/react/field";
import {Input} from "@ui-sdk/react/input";
import {SubmitEventHandler, useState} from "react";
import {
    FileInput, FileInputDropzone, FileInputOptions,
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

export default function CreateNewOrgForm() {
    const createOrg = useCreateOrganization(authClient);
    const [defaultLogo] = useState<File[]>();
    const [preview, setPreview] = useState("/vercel.svg");
    const defaultWorkspaceName = faker.internet.domainWord();

    const onSubmit: SubmitEventHandler = async (event) => {
        event.preventDefault();
        const data = new FormData(event.target);
        const name = data.get("name")?.toString();
        if (!name) {
            throw new Error("")
        }

        await createOrg.mutateAsync({
            name,
        })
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
                <Input defaultValue={defaultWorkspaceName} type="text" placeholder="e.g: google"/>
            </Field>
            <Field name="logo">
                <FieldLabel>
                    Workspace logo
                </FieldLabel>
                <FieldDescription>
                    You can change this later in settings.
                </FieldDescription>
                <FileInput defaultValue={defaultLogo} onValueChange={onValueChange}>
                    {
                        () => {

                            return (

                                <FileInputDropzone>
                                    <ImageCropper aria-label="Cover photo"
                                                  className="w-25"
                                                  minWidth={50}
                                                  minHeight={50}
                                                  shape="circle"
                                                  src={preview}
                                                  aspectRatio={1}>
                                        <ImageCropperViewport>
                                            <ImageCropperImage width={50} height={50} alt="Your cover photo"/>
                                            <ImageCropperSelection/>
                                            <ImageCropperHandle position="n"/>
                                            <ImageCropperHandle position="e"/>
                                            <ImageCropperHandle position="w"/>
                                            <ImageCropperHandle position="s"/>

                                        </ImageCropperViewport>
                                    </ImageCropper>
                                </FileInputDropzone>
                            )
                        }
                    }
                </FileInput>
            </Field>
            <div data-slot="button-group">
                <Button>
                    Submit
                </Button>
                <Button>
                    Reset
                </Button>
            </div>
        </form>
    )
}
