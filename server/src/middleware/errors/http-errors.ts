import { AppError } from "./base";
import { HttpStatus } from "@solvyrn-memories/shared";

export class NotFoundError extends AppError {
    constructor(message: string = "Resource not found") {
        super(message, HttpStatus.NOT_FOUND);
    }
}

export class ValidationError extends AppError {
    constructor(message: string = "Validation failed") {
        super(message, HttpStatus.BAD_REQUEST);
    }
}

export class ConflictError extends AppError {
    constructor(message: string = "Resource already exists") {
        super(message, HttpStatus.CONFLICT);
    }
}

export class UnauthorizedError extends AppError {
    constructor(message: string = "Unauthorized") {
        super(message, HttpStatus.UNAUTHORIZED);
    }
}

export class ForbiddenError extends AppError {
    constructor(message: string = "Forbidden") {
        super(message, HttpStatus.FORBIDDEN);
    }
}

export class BadRequestError extends AppError {
    constructor(message: string = "Bad request") {
        super(message, HttpStatus.BAD_REQUEST);
    }
}

export class InternalServerError extends AppError {
    constructor(message: string = "Internal server error") {
        super(message, HttpStatus.INTERNAL_SERVER_ERROR, false);
    }
}
