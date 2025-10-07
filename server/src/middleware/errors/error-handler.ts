import { NextFunction, Request, Response } from "express";
import { AppError } from "./base";
import { handlePrismaError } from "./prisma-error-handler";
import { HttpStatus } from "@solvyrn-memories/shared";
import { ZodError } from "zod";
import { ValidationError } from "./http-errors";

export const errorHandler = (
    error: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error("Error:", error);

    let handledError = handlePrismaError(error) || error;

    if (!(handledError instanceof AppError)) {
        handledError = new AppError(
            "An unexpected error occurred",
            HttpStatus.INTERNAL_SERVER_ERROR,
            false
        );
    }

    if (handledError instanceof ZodError) {
        handledError = new ValidationError("Zod validation error");
    }

    const appError = handledError as AppError;

    if (!appError.isOperational) {
        console.error("Non-operational error:", appError);
    }

    res.status(appError.status).json(appError.toJSON());
};
