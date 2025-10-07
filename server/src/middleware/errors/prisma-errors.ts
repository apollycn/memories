import { AppError } from "./base";
import { HttpCode, HttpStatus } from "@solvyrn-memories/shared";

export class PrismaError extends AppError {
    public readonly prismaCode: string;

    constructor(
        message: string,
        status: number,
        code: HttpCode,
        prismaCode: string
    ) {
        super(message, status, code);
        this.prismaCode = prismaCode;
        this.name = "PrismaError";
    }
}

export class PrismaUniqueConstraintError extends PrismaError {
    constructor(field: string = "field") {
        super(
            `A record with this ${field} already exists`,
            HttpStatus.CONFLICT,
            HttpCode.PRISMA_CONFLICT,
            "P2002"
        );
    }
}

export class PrismaRecordNotFoundError extends PrismaError {
    constructor(message: string = "Record not found") {
        super(
            message,
            HttpStatus.NOT_FOUND,
            HttpCode.PRISMA_NOT_FOUND,
            "P2025"
        );
    }
}

export class PrismaForeignKeyError extends PrismaError {
    constructor(message: string = "Invalid reference to related record") {
        super(message, HttpStatus.BAD_REQUEST, HttpCode.BAD_REQUEST, "P2003");
    }
}

export class PrismaRequiredRelationError extends PrismaError {
    constructor(message: string = "Missing required relationship") {
        super(message, HttpStatus.BAD_REQUEST, HttpCode.BAD_REQUEST, "P2014");
    }
}

export class PrismaInvalidDataError extends PrismaError {
    constructor(message: string = "Invalid data provided") {
        super(message, HttpStatus.BAD_REQUEST, HttpCode.BAD_REQUEST, "P2000");
    }
}

export class PrismaConnectionError extends PrismaError {
    constructor(message: string = "Database connection failed") {
        super(
            message,
            HttpStatus.SERVICE_UNAVAILABLE,
            HttpCode.DATABASE_ERROR,
            "P1001"
        );
        this.isOperational = false;
    }
}

export class PrismaTableNotFoundError extends PrismaError {
    constructor(message: string = "Database table not found") {
        super(
            message,
            HttpStatus.INTERNAL_SERVER_ERROR,
            HttpCode.PRISMA_NOT_FOUND,
            "P2021"
        );
        this.isOperational = false;
    }
}
