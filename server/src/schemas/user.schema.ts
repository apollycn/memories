import { z } from "zod";

export const emailSchema = z.email("Invalid email format");

export const passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(64, "Password must be at most 64 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character"
    );

export const usernameSchema = z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be at most 20 characters long")
    .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores"
    );

export const userBaseSchema = z.object({
    email: emailSchema,
    password: passwordSchema,
    username: usernameSchema,
});

export const registerSchema = z.object({
    body: userBaseSchema,
});

export const loginSchema = z.object({
    body: z.object({
        emailOrUsername: emailSchema.or(usernameSchema),
        password: passwordSchema,
    }),
});

export const getUserByIdSchema = z.object({
    params: z.object({
        id: z.uuid("Invalid user ID"),
    }),
});

export const updateUserSchema = z.object({
    params: z.object({
        id: z.uuid("Invalid user ID"),
    }),
    body: userBaseSchema.partial(),
});

export const getUsersSchema = z.object({
    query: z.object({
        cursor: z.string().optional(),
        limit: z.preprocess(
            (val) => (val ? Number(val) : 10),
            z.number().int().positive().max(100)
        ),
    }),
});
