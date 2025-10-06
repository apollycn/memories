import { asyncHandler } from "src/utils/asyncHandler";
import jwt from "jsonwebtoken";
import env from "src/config/env";
import { ForbiddenError, UnauthorizedError } from "./errors";
import { Request } from "express";
import z from "zod";

type Role = "user" | "admin";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        email: string;
        role: Role;
    };
}

interface AuthorizeOptions {
    roles?: Role[];
    ownerParam?: string;
}

export const jwtPayloadSchema = z.object({
    id: z.string(),
    email: z.email(),
    role: z.enum(["admin", "user"]),
});

export const authenticate = asyncHandler(
    async (req: AuthRequest, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedError("No authentication token provided");
        }

        const token = authHeader.split(" ")[1];
        req.user = jwtPayloadSchema.parse(jwt.verify(token, env.JWT_SECRET!));

        next();
    }
);

export const authorize = ({ roles, ownerParam }: AuthorizeOptions) => {
    return asyncHandler(async (req: AuthRequest, res, next) => {
        const user = req.user;

        if (!user) {
            throw new UnauthorizedError("No user found");
        }

        if (roles && !roles.includes(user.role)) {
            throw new ForbiddenError("Insufficient role");
        }

        if (ownerParam && req.params[ownerParam] !== user.id) {
            throw new ForbiddenError("Cannot access this resource");
        }

        next();
    });
};
