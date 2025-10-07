import { Router } from "express";
import { authenticate } from "src/middleware/auth";

const router = Router();

router.use(authenticate);
