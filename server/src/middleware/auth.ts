import { asyncHandler } from "../utils/async-handler";
import jwt from "jsonwebtoken";
import env from "../config/env";
import { ForbiddenError, UnauthorizedError } from "./errors";
import { Request } from "express";
import { HttpCode } from "@solvyrn-memories/shared";
import { jwtPayloadSchema } from "src/schemas/jwt-payload.schema";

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

export const authenticate = asyncHandler(
    async (req: AuthRequest, res, next) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedError(
                "No authentication token provided",
                HttpCode.INVALID_TOKEN
            );
        }

        const token = authHeader.split(" ")[1];
        req.user = jwtPayloadSchema.parse(jwt.verify(token, env.JWT_SECRET));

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
