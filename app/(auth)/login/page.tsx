"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { type LoginSchemaType, loginSchema } from "@/lib/schema";
import { OAuth } from "../_components/oauth";

export default function LoginPageRoute() {
    return (
        <Suspense>
            <LoginPage />
        </Suspense>
    );
}

function LoginPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect");
    const lastMethod = authClient.getLastUsedLoginMethod();

    const [isVisible, setIsVisible] = useState<boolean>(false);
    const toggleVisibility = () => setIsVisible((prevState) => !prevState);
    const form = useForm<LoginSchemaType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            rememberMe: false,
        },
    });

    async function onSubmit({ email, password, rememberMe }: LoginSchemaType) {
        setError(null);
        setLoading(true);

        const { error: signInError } = await authClient.signIn.email({
            email,
            password,
            rememberMe,
        });

        setLoading(false);

        if (signInError) {
            setError(signInError.message || "Something went wrong");
        } else {
            toast.success("Signed in successfully");
            router.push(redirect ?? "/dashboard");
        }
    }

    return (
        <div className="space-y-6">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl text-foreground">Welcome!</h2>
                <p className="text-muted-foreground">
                    Enter your email and password to access your account.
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
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center">
                                    <FormLabel htmlFor="password">
                                        Password
                                    </FormLabel>
                                    <Link
                                        className="ml-auto inline-block text-muted-foreground text-xs underline underline-offset-2"
                                        href="/forgot-password"
                                    >
                                        Forgot your password?
                                    </Link>
                                </div>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            className="pe-9 text-sm shadow-none"
                                            {...field}
                                            placeholder="Enter password"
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
                        name="rememberMe"
                        render={({ field }) => (
                            <FormItem className="flex items-center gap-2">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        id="rememberMe"
                                        name={field.name}
                                        onCheckedChange={field.onChange}
                                        ref={field.ref}
                                    />
                                </FormControl>
                                <FormLabel
                                    className="text-muted-foreground"
                                    htmlFor="rememberMe"
                                >
                                    Remember me
                                </FormLabel>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {error && (
                        <div className="text-red-600 text-sm" role="alert">
                            {error}
                        </div>
                    )}

                    <Button
                        className="relative w-full"
                        disabled={loading}
                        type="submit"
                    >
                        {lastMethod === "email" && (
                            <Badge
                                className="-top-2 -right-2 absolute"
                                variant="secondary"
                            >
                                LAST
                            </Badge>
                        )}
                        {loading ? (
                            <>
                                <Loader2Icon className="animate-spin" />
                                Logging in...
                            </>
                        ) : (
                            "Log In"
                        )}
                    </Button>
                </form>
            </Form>
            <div className="flex w-full items-center gap-2">
                <Separator className="flex-1" />
                <span className="text-muted-foreground text-xs uppercase">
                    or continue with
                </span>
                <Separator className="flex-1" />
            </div>
            <OAuth />
            <div className="flex items-center justify-center gap-2">
                <span className="text-muted-foreground text-sm">
                    Don't have an account?
                </span>
                <Link
                    className="text-primary text-sm underline-offset-4 hover:underline"
                    href="/register"
                >
                    Register
                </Link>
            </div>
        </div>
    );
}
