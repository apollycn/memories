import z from "zod";

export const jwtPayloadSchema = z.object({
    id: z.string(),
    email: z.email(),
    role: z.enum(["ADMIN", "USER"]),
});
