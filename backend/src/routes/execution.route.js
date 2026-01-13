import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { executeCode } from "../controllers/execution.controller.js";

const router = Router();

router.post("/", authMiddleware, executeCode);

export default router;
