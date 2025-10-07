import { AppError } from "./base";
import { HttpCode, HttpStatus } from "@solvyrn-memories/shared";

export class NotFoundError extends AppError {
    constructor(
        message: string = "Resource not found",
        code: HttpCode = HttpCode.NOT_FOUND
    ) {
        super(message, HttpStatus.NOT_FOUND, code);
    }
}

export class ValidationError extends AppError {
    constructor(
        message: string = "Validation failed",
        code: HttpCode = HttpCode.VALIDATION_ERROR
    ) {
        super(message, HttpStatus.BAD_REQUEST, code);
    }
}

export class ConflictError extends AppError {
    constructor(
        message: string = "Resource already exists",
        code: HttpCode.CONFLICT
    ) {
        super(message, HttpStatus.CONFLICT, code);
    }
}

export class UnauthorizedError extends AppError {
    constructor(
        message: string = "Unauthorized",
        code: HttpCode = HttpCode.UNAUTHORIZED
    ) {
        super(message, HttpStatus.UNAUTHORIZED, code);
    }
}

export class ForbiddenError extends AppError {
    constructor(
        message: string = "Forbidden",
        code: HttpCode = HttpCode.FORBIDDEN
    ) {
        super(message, HttpStatus.FORBIDDEN, code);
    }
}

export class BadRequestError extends AppError {
    constructor(
        message: string = "Bad request",
        code: HttpCode = HttpCode.BAD_REQUEST
    ) {
        super(message, HttpStatus.BAD_REQUEST, code);
    }
}

export class InternalServerError extends AppError {
    constructor(message: string = "Internal server error") {
        super(
            message,
            HttpStatus.INTERNAL_SERVER_ERROR,
            HttpCode.INTERNAL_SERVER_ERROR,
            false
        );
    }
}
