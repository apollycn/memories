import env from "../../config/env";
import { HttpCode, HttpStatus } from "@solvyrn-memories/shared";

export class AppError extends Error {
    public readonly status: number;
    public readonly code: HttpCode;
    public isOperational: boolean;

    constructor(
        message: string,
        status: number = HttpStatus.INTERNAL_SERVER_ERROR,
        code: HttpCode = HttpCode.INTERNAL_SERVER_ERROR,
        isOperational: boolean = true
    ) {
        super(message);

        if (status < 400 || status > 599) {
            throw new Error(`Invalid HTTP status error code: ${status}`);
        }

        this.status = status;
        this.code = code;
        this.isOperational = isOperational;

        Error.captureStackTrace?.(this, new.target);
    }

    toJSON() {
        return {
            message: this.message,
            status: this.status,
            code: this.code,
            isOperational: this.isOperational,
            stack: env.isDevelopment ? this.stack : undefined,
        };
    }
}
