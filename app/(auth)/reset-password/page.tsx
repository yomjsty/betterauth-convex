import { Loader2, OctagonAlertIcon, OctagonMinusIcon } from "lucide-react";
import { Suspense } from "react";
import prisma from "@/lib/prisma";
import ResetPasswordForm from "./reset-password-form";

type ResetPasswordPageProps = {
    searchParams: Promise<{
        token: string;
    }>;
};

export default function ResetPasswordRoute({
    searchParams,
}: ResetPasswordPageProps) {
    return (
        <Suspense
            fallback={
                <div>
                    <Loader2 className="flex size-10 w-full animate-spin items-center justify-center" />
                </div>
            }
        >
            <ResetPasswordPage searchParams={searchParams} />
        </Suspense>
    );
}

async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
    const { token } = await searchParams;

    if (!token) {
        return (
            <div className="">
                <div className="flex flex-col items-center justify-center gap-4 text-amber-500">
                    <OctagonMinusIcon className="size-10" />
                    <h1 className="font-bold text-xl">Missing token</h1>
                </div>
            </div>
        );
    }

    const isTokenValid = await prisma.verification.findFirst({
        where: {
            identifier: `reset-password:${token}`,
        },
    });

    if (!isTokenValid) {
        return (
            <div className="">
                <div className="flex flex-col items-center justify-center gap-4 text-red-600">
                    <OctagonAlertIcon className="size-10" />
                    <h1 className="font-bold text-xl">Invalid token</h1>
                </div>
            </div>
        );
    }

    return <ResetPasswordForm token={token} />;
}
