import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        email: z.email("Invalid email format"),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters long")
            .max(64, "Password must be at most 64 characters long")
            .regex(
                /[A-Z]/,
                "Password must contain at least one uppercase letter"
            )
            .regex(
                /[a-z]/,
                "Password must contain at least one lowercase letter"
            )
            .regex(/[0-9]/, "Password must contain at least one number")
            .regex(
                /[^A-Za-z0-9]/,
                "Password must contain at least one special character"
            ),
        username: z
            .string()
            .min(3, "Username must be at least 3 characters long")
            .max(20, "Username must be at most 20 characters long")
            .regex(
                /^[a-zA-Z0-9_]+$/,
                "Username can only contain letters, numbers, and underscores"
            ),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        emailOrUsername: z
            .email("Invalid email format")
            .or(z.string().min(3, "Email or username is required")),
        password: z.string().min(1, "Password is required"),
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
    body: z.object({
        username: z.string().min(2).optional(),
        email: z.email().optional(),
    }),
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
