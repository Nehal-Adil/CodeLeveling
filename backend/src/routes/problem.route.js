import express from "express";
import { authMiddleware, isAdmin } from "../middlewares/auth.middleware.js";
import {
  createProblem,
  deleteProblem,
  getAllProblems,
  getProblemById,
  getSolvedProblemsByUser,
  updateProblem,
} from "../controllers/problem.controller.js";

const router = express.Router();

router.post("/create-problem", authMiddleware, isAdmin, createProblem);

router.get("/get-all-problems", authMiddleware, getAllProblems);

router.get("/get-problem/:id", authMiddleware, getProblemById);

router.put("/update-problem/:id", authMiddleware, isAdmin, updateProblem);

router.delete("/delete-problems/:id", authMiddleware, isAdmin, deleteProblem);

router.get("/get-solved-problems", authMiddleware, getSolvedProblemsByUser);

export default router;
