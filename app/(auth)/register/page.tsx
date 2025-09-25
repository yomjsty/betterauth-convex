"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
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
import { type RegisterSchemaType, registerSchema } from "@/lib/schema";

export default function RegisterPage() {
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const toggleVisibility = () => setIsVisible((prevState) => !prevState);
    const form = useForm<RegisterSchemaType>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    async function onSubmit({ email, password, name }: RegisterSchemaType) {
        setError(null);

        const { error: signUpError } = await authClient.signUp.email({
            email,
            password,
            name,
            callbackURL: "/email-verified",
        });

        if (signUpError) {
            setError(signUpError.message || "Something went wrong");
        } else {
            toast.success("Signed up successfully");
            router.push("/dashboard");
        }
    }

    const loading = form.formState.isSubmitting;

    return (
        <div className="space-y-6">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl text-foreground">
                    Register an Account
                </h2>
                <p className="text-muted-foreground">
                    Create a new account to get started us.
                </p>
            </div>
            <Form {...form}>
                <form
                    className="space-y-5"
                    onSubmit={form.handleSubmit(onSubmit)}
                >
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input
                                        className="text-sm shadow-none"
                                        placeholder="John Doe"
                                        type="text"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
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
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center">
                                    <FormLabel htmlFor="password">
                                        Confirm Password
                                    </FormLabel>
                                </div>
                                <FormControl>
                                    <div className="relative">
                                        <Input
                                            className="pe-9 text-sm shadow-none"
                                            {...field}
                                            placeholder="Enter confirm password"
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
                    {error && (
                        <div className="text-red-600 text-sm" role="alert">
                            {error}
                        </div>
                    )}
                    <Button className="w-full" disabled={loading} type="submit">
                        {loading ? (
                            <>
                                <Loader2Icon className="animate-spin" />
                                Registering...
                            </>
                        ) : (
                            "Register"
                        )}
                    </Button>
                    <span className="block text-sm">
                        By registering, you agree to our{" "}
                        <Link
                            className="text-primary underline-offset-4 hover:underline"
                            href="/terms"
                        >
                            Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                            className="text-primary underline-offset-4 hover:underline"
                            href="/privacy"
                        >
                            Privacy Policy
                        </Link>
                        .
                    </span>
                </form>
            </Form>
            <div className="flex items-center justify-center gap-2">
                <span className="text-muted-foreground text-sm">
                    Already have an account?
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
