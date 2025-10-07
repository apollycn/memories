import { ApiError, ApiResponse, HttpStatus } from "@solvyrn-memories/shared";
import { Response } from "express";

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

    static error(res: Response, error: ApiError, status: HttpStatus) {
        const response: ApiResponse = {
            success: false,
            error,
            timestamp: new Date().toISOString(),
        };

        return res.status(status).json(response);
    }
}
