import { Roles } from "@solvyrn-memories/shared";
import { Router } from "express";
import { UserController } from "../controllers/userController";
import { authenticate, authorize } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { getUserByIdSchema, getUsersSchema } from "../schemas/user.schema";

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

export default router;
