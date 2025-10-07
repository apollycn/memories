import { HttpCode } from "../constants";

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: ApiError;
    message?: string;
    timestamp?: string;
}

export interface ApiError {
    message: string;
    status: number;
    code: HttpCode;
    isOperational: boolean;
    stack: string | undefined;
}
