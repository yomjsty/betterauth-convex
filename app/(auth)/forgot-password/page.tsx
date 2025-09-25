"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import {
    type ForgotPasswordSchemaType,
    forgotPasswordSchema,
} from "@/lib/schema";

export default function ForgotPasswordPage() {
    const [loading, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const form = useForm<ForgotPasswordSchemaType>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    function onSubmit(values: ForgotPasswordSchemaType) {
        setError(null);
        setSuccess(null);

        startTransition(async () => {
            try {
                const { error: sendResetPasswordError } =
                    await authClient.requestPasswordReset({
                        email: values.email,
                        redirectTo: "/reset-password",
                    });

                if (sendResetPasswordError) {
                    setError(
                        sendResetPasswordError.message || "Something went wrong"
                    );
                } else {
                    setSuccess(
                        "If an account exists with this email, you will receive an email to reset your password"
                    );
                    form.reset({ email: "" });
                }
            } catch {
                setError("Something went wrong");
            }
        });
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2 text-center">
                <Link
                    className={buttonVariants({
                        variant: "ghost",
                        className:
                            "absolute top-8 left-8 cursor-pointer p-2 hover:bg-gray-100 lg:hidden",
                    })}
                    href="/login"
                >
                    <ArrowLeftIcon className="size-4" />
                </Link>
                <h2 className="text-3xl text-foreground">Forgot Password</h2>
                <p className="text-muted-foreground">
                    Enter your email to reset your password.
                </p>
            </div>
            <Form {...form}>
                <form
                    className="space-y-5"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input
                                        className="text-sm shadow-none"
                                        placeholder="johndoe@mail.com"
                                        type="email"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button className="w-full" disabled={loading} type="submit">
                        {loading ? (
                            <>
                                <Loader2Icon className="animate-spin" />
                                Sending...
                            </>
                        ) : (
                            "Send Reset Link"
                        )}
                    </Button>
                </form>
                {success && <p className="text-green-500 text-sm">{success}</p>}
                {error && <p className="text-red-500 text-sm">{error}</p>}
            </Form>
            <div className="flex items-center justify-center gap-2">
                <span className="text-muted-foreground text-sm">
                    Remember your password?
                </span>
                <Link
                    className="text-primary text-sm underline-offset-4 hover:underline"
                    href="/login"
                >
                    Login
                </Link>
            </div>
        </div>
    );
}
