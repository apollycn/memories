import { Roles } from "@solvyrn-memories/shared";
import z from "zod";

export const jwtPayloadSchema = z.object({
    id: z.string(),
    email: z.email(),
    role: z.enum(Roles),
});
