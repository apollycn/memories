import { Roles } from "@solvyrn-memories/shared";
import { Router } from "express";
import { UserController } from "../controllers/userController";
import { authenticate, authorize } from "../middleware/auth";
import { validate } from "../middleware/validate";
import {
    getUserByIdSchema,
    getUsersSchema,
    updateUserSchema,
} from "../schemas/user.schema";

const router = Router();
const userController = new UserController();

router.use(authenticate);

router.get(
    "/:id",
    validate(getUserByIdSchema),
    authorize({ ownerParam: "id" }),
    userController.getUserById
);

router.get(
    "/",
    validate(getUsersSchema),
    authorize({ roles: [Roles.ADMIN] }),
    userController.getUsers
);

router.put(
    "/:id",
    validate(updateUserSchema),
    authorize({ ownerParam: "id" }),
    userController.updateUserById
);

export default router;
