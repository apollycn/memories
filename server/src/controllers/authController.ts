import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/async-handler";
import { HttpStatus, LoginDto } from "@solvyrn-memories/shared";
import { UserService } from "../services/userService";
import { ApiResponseUtil } from "../utils/api-response-util";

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

    getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
        const user = await UserService.getUserById(req.user!.id);
        ApiResponseUtil.success(
            res,
            user,
            undefined,
            HttpStatus.PARTIAL_CONTENT
        );
    });
}
