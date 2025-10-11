import { Router } from "express";
import { AuthController } from "../controllers/authController";
import { authenticate, authorize } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { loginSchema, registerSchema } from "../schemas/user.schema";
import { authLimiter } from "../middleware/rateLimiter";

const router = Router();
const authController = new AuthController();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authLimiter, authController.login);
router.get("/me", authenticate, authController.getMe);
router.post("/forgot", authenticate);

export default router;
