import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .email("Invalid email address")
        .min(1, { message: "Email is required" }),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional(),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;

export const registerSchema = z
    .object({
        email: z
            .email("Invalid email address")
            .min(1, { message: "Email is required" }),
        name: z
            .string()
            .min(3, { message: "Name must be at least 3 characters long" }),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
        confirmPassword: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export type RegisterSchemaType = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
    email: z
        .email("Invalid email address")
        .min(1, { message: "Email is required" }),
});

export type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
        confirmPassword: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export type ResetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
        confirmNewPassword: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .regex(/[A-Z]/, {
                message:
                    "Password must contain at least one uppercase character",
            })
            .regex(/[^A-Za-z0-9]/, {
                message: "Password must contain at least one special character",
            }),
        revokeOtherSessions: z.boolean().optional(),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: "New passwords do not match",
        path: ["confirmPassword"],
    });

export type ChangePasswordSchemaType = z.infer<typeof changePasswordSchema>;
