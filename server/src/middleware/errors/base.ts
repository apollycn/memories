import env from "../../config/env";
import { HttpStatus } from "@solvyrn-memories/shared";

export class AppError extends Error {
    public readonly status: number;
    public readonly options: { cause?: unknown } | undefined;
    public isOperational: boolean;

    constructor(
        message: string,
        status: number = HttpStatus.INTERNAL_SERVER_ERROR,
        isOperational: boolean = true,
        options?: { cause?: unknown }
    ) {
        super(message);

        if (status < 400 || status > 599) {
            throw new Error(`Invalid HTTP status code: ${status}`);
        }

        this.status = status;
        this.isOperational = isOperational;
        this.name = new.target.name;
        this.options = options;

        Error.captureStackTrace?.(this, new.target);
    }

    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            isOperational: this.isOperational,
            stack: env.isDevelopment ? this.stack : undefined,
        };
    }
}
