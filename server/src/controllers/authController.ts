import { Response } from "express";
import { asyncHandler } from "../utils/async-handler";
import { AuthRequest, HttpStatus, LoginDto } from "@solvyrn-memories/shared";
import { UserService } from "../services/userService";
import { ApiResponseUtil } from "../utils/api-response-util";

// TODO: Add a refresh token and access token for better security
export class AuthController {
    register = asyncHandler(async (req, res, next) => {
        const result = await UserService.createUser(req.body);

        ApiResponseUtil.success(
            res,
            result,
            "User registered successfully",
            HttpStatus.CREATED
        );
    });

    login = asyncHandler(async (req: AuthRequest, res) => {
        const { emailOrUsername, password }: LoginDto = req.body;
        const result = await UserService.login(emailOrUsername, password);

        ApiResponseUtil.success(res, result, "Login successful");
    });

    getMe = asyncHandler(async (req: AuthRequest, res) => {
        const user = await UserService.getUserById(req.user!.id);
        ApiResponseUtil.success(
            res,
            user,
            undefined,
            HttpStatus.PARTIAL_CONTENT
        );
    });

    forgot = asyncHandler(async (req: AuthRequest) => {});
}
