"use client";
import {useCreateOrganization} from "@better-auth-ui/react/plugins/organization";
import {authClient} from "@/lib/auth/client";
import CreateNewOrgForm from "@/app/features/create-new-org-form";

export default function NewWorkspace() {
    const createOrganization = useCreateOrganization(authClient);

    return (
        <main className="h-dvh flex flex-col justify-center">
            <CreateNewOrgForm/>
        </main>
    )
}