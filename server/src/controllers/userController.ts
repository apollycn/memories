import {
    AuthRequest,
    PaginatedResponse,
    PaginationParams,
    SafeUser,
} from "@solvyrn-memories/shared";
import { UserService } from "../services/userService";
import { ApiResponseUtil } from "../utils/api-response-util";
import { asyncHandler } from "../utils/async-handler";

export class UserController {
    getUserById = asyncHandler(async (req: AuthRequest, res, next) => {
        const user = await UserService.getUserById(req.user!.id);

        ApiResponseUtil.success(
            res,
            user,
            `Successfully obtained data for ${user.username}`
        );
    });

    getUsers = asyncHandler(async (req, res, next) => {
        const { cursor, limit } =
            req.query as unknown as PaginationParams<string>;

        const users = await UserService.getUsers({ cursor, limit });
        const nextCursor =
            users.length === limit ? users[users.length - 1].id : undefined;

        const resData: PaginatedResponse<string, SafeUser> = {
            data: users,
            pagination: {
                nextCursor,
                limit,
                hasMore: !!nextCursor,
            },
        };

        ApiResponseUtil.success(res, resData, "Successfully obtained users");
    });

    updateUserById = asyncHandler(async (req: AuthRequest, res, next) => {
        const user = await UserService.updateUserById(req.user!.id, req.body);

        ApiResponseUtil.success(res, user, "Successfully updated user");
    });
}
