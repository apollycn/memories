import { AppError } from "./base";
import { HttpStatus } from "@solvyrn-memories/shared";

export class PrismaError extends AppError {
    public readonly code: string;
    public readonly meta?: Record<string, unknown> | undefined;

    constructor(
        message: string,
        status: number,
        code: string,
        meta?: Record<string, unknown> | undefined
    ) {
        super(message, status);
        this.code = code;
        this.meta = meta;
        this.name = "PrismaError";
    }
}

export class PrismaUniqueConstraintError extends PrismaError {
    constructor(field: string = "field") {
        super(
            `A record with this ${field} already exists`,
            HttpStatus.CONFLICT,
            "P2002"
        );
    }
}

export class PrismaRecordNotFoundError extends PrismaError {
    constructor(message: string = "Record not found") {
        super(message, HttpStatus.NOT_FOUND, "P2025");
    }
}

export class PrismaForeignKeyError extends PrismaError {
    constructor(message: string = "Invalid reference to related record") {
        super(message, HttpStatus.BAD_REQUEST, "P2003");
    }
}

export class PrismaRequiredRelationError extends PrismaError {
    constructor(message: string = "Missing required relationship") {
        super(message, HttpStatus.BAD_REQUEST, "P2014");
    }
}

export class PrismaInvalidDataError extends PrismaError {
    constructor(message: string = "Invalid data provided") {
        super(message, HttpStatus.BAD_REQUEST, "P2000");
    }
}

export class PrismaConnectionError extends PrismaError {
    constructor(message: string = "Database connection failed") {
        super(message, HttpStatus.SERVICE_UNAVAILABLE, "P1001", undefined);
        this.isOperational = false;
    }
}

export class PrismaTableNotFoundError extends PrismaError {
    constructor(message: string = "Database table not found") {
        super(message, HttpStatus.INTERNAL_SERVER_ERROR, "P2021", undefined);
        this.isOperational = false;
    }
}
