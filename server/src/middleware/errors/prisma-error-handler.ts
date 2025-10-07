import { Prisma } from "@prisma/client";
import {
    PrismaError,
    PrismaInvalidDataError,
    PrismaUniqueConstraintError,
    PrismaRecordNotFoundError,
    PrismaForeignKeyError,
    PrismaRequiredRelationError,
    PrismaConnectionError,
    PrismaTableNotFoundError,
} from "./prisma-errors";
import { HttpCode, HttpStatus } from "@solvyrn-memories/shared";

export function handlePrismaError(error: unknown): PrismaError | null {
    // Handle Prisma validation errors
    if (error instanceof Prisma.PrismaClientValidationError) {
        return new PrismaInvalidDataError("Invalid data provided");
    }

    // Not a Prisma error we recognize — let the main handler decide
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
        return null;
    }

    switch (error.code) {
        case "P2002": {
            // Unique constraint violation
            const field = (error.meta?.target as string[])?.[0] || "field";
            return new PrismaUniqueConstraintError(field);
        }

        case "P2025": {
            // Record not found
            return new PrismaRecordNotFoundError();
        }

        case "P2003": {
            // Foreign key constraint violation
            return new PrismaForeignKeyError();
        }

        case "P2014": {
            // Required relation violation
            return new PrismaRequiredRelationError();
        }

        case "P1001": {
            // Connection error
            return new PrismaConnectionError();
        }

        case "P2000": {
            // Invalid data
            return new PrismaInvalidDataError();
        }

        case "P2021": {
            // Table doesn't exist
            return new PrismaTableNotFoundError();
        }

        case "P2011": {
            // Null constraint violation
            return new PrismaError(
                "Required field is missing",
                HttpStatus.BAD_REQUEST,
                HttpCode.PRISMA_NOT_FOUND,
                "P2011"
            );
        }

        case "P2012": {
            // Missing required value
            return new PrismaError(
                "Missing required value",
                HttpStatus.BAD_REQUEST,
                HttpCode.PRISMA_NOT_FOUND,
                "P2012"
            );
        }

        case "P2013": {
            // Missing required argument
            return new PrismaError(
                "Missing required argument",
                HttpStatus.BAD_REQUEST,
                HttpCode.PRISMA_NOT_FOUND,
                "P2013"
            );
        }

        default: {
            // Generic Prisma error
            return new PrismaError(
                "Database operation failed",
                HttpStatus.INTERNAL_SERVER_ERROR,
                HttpCode.DATABASE_ERROR,
                ""
            );
        }
    }
}
