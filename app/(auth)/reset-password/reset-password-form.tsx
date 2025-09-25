"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
    type ResetPasswordSchemaType,
    resetPasswordSchema,
} from "@/lib/schema";

export default function ResetPasswordForm({ token }: { token: string }) {
    const [loading, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const toggleVisibility = () => setIsVisible((prevState) => !prevState);
    const router = useRouter();

    const form = useForm<ResetPasswordSchemaType>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    function onSubmit(values: ResetPasswordSchemaType) {
        setError(null);
        setSuccess(null);

        startTransition(async () => {
            try {
                const { error: resetPasswordError } =
                    await authClient.resetPassword({
                        token,
                        newPassword: values.password,
                    });

                if (resetPasswordError) {
                    setError(
                        resetPasswordError.message || "Something went wrong"
                    );
                } else {
                    form.reset();
                    setSuccess(
                        "Password reset successfully. You can now login with your new password."
                    );
                    setTimeout(() => {
                        router.push("/login");
                    }, 3000);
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
                <h2 className="text-3xl text-foreground">Reset Password</h2>
                <p className="text-muted-foreground">
                    Enter your new password.
                </p>
            </div>
            <Form {...form}>
                <form
                    className="space-y-5"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center">
                                    <FormLabel htmlFor="password">
                                        New Password
                                    </FormLabel>
                                </div>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            className="pe-9 text-sm shadow-none"
                                            {...field}
                                            placeholder="Enter new password"
                                            type={
                                                isVisible ? "text" : "password"
                                            }
                                        />
                                        <button
                                            aria-controls="password"
                                            aria-label={
                                                isVisible
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            aria-pressed={isVisible}
                                            className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                            onClick={toggleVisibility}
                                            type="button"
                                        >
                                            {isVisible ? (
                                                <EyeOffIcon
                                                    aria-hidden="true"
                                                    size={16}
                                                />
                                            ) : (
                                                <EyeIcon
                                                    aria-hidden="true"
                                                    size={16}
                                                />
                                            )}
                                        </button>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center">
                                    <FormLabel htmlFor="password">
                                        Confirm New Password
                                    </FormLabel>
                                </div>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            className="pe-9 text-sm shadow-none"
                                            {...field}
                                            placeholder="Enter confirm new password"
                                            type={
                                                isVisible ? "text" : "password"
                                            }
                                        />
                                        <button
                                            aria-controls="password"
                                            aria-label={
                                                isVisible
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            aria-pressed={isVisible}
                                            className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground focus:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                            onClick={toggleVisibility}
                                            type="button"
                                        >
                                            {isVisible ? (
                                                <EyeOffIcon
                                                    aria-hidden="true"
                                                    size={16}
                                                />
                                            ) : (
                                                <EyeIcon
                                                    aria-hidden="true"
                                                    size={16}
                                                />
                                            )}
                                        </button>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button className="w-full" disabled={loading} type="submit">
                        {loading ? (
                            <>
                                <Loader2Icon className="animate-spin" />
                                Resetting...
                            </>
                        ) : (
                            "Reset Password"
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
