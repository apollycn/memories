import { NextFunction, Request, Response } from "express";
import { AppError } from "./base";
import { handlePrismaError } from "./prisma-error-handler";
import { HttpCode, HttpStatus } from "@solvyrn-memories/shared";
import { ZodError } from "zod";
import { BadRequestError, ValidationError } from "./http-errors";
import { ApiResponseUtil } from "../../utils/api-response-util";
import { JsonWebTokenError } from "jsonwebtoken";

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
            HttpCode.INTERNAL_SERVER_ERROR,
            false
        );
    }

    if (handledError instanceof ZodError) {
        handledError = new ValidationError(
            "Zod validation error",
            HttpCode.VALIDATION_ERROR
        );
    }

    if (handledError instanceof JsonWebTokenError) {
        handledError = new BadRequestError(
            "Invalid JWT signature",
            HttpCode.INVALID_TOKEN
        );
    }

    ApiResponseUtil.error(res, handledError as AppError);
};
