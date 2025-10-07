import { ApiError, ApiResponse, HttpStatus } from "@solvyrn-memories/shared";
import { Response } from "express";
import { AppError } from "src/middleware/errors";

export class ApiResponseUtil {
    static success<T>(
        res: Response,
        data: T,
        message?: string,
        status: HttpStatus = HttpStatus.OK
    ) {
        const response: ApiResponse<T> = {
            success: true,
            data,
            message,
            timestamp: new Date().toISOString(),
        };

        return res.status(status).json(response);
    }

    static error(res: Response, error: AppError) {
        const response: ApiResponse = {
            success: false,
            error: error.toJSON(),
            timestamp: new Date().toISOString(),
        };

        return res.status(error.status).json(response);
    }
}
