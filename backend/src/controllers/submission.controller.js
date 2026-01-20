import { and, count, eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { submissions } from "../db/schema/submission.js";

const getAllSubmissions = async (req, res) => {
  try {
    const userId = req.user.id;

    const userSubmissions = await db
      .select()
      .from(submissions)
      .where(eq(submissions.userId, userId));

    res.status(200).json({
      message: "Submissions retrieved successfully",
      submissions: userSubmissions,
    });
  } catch (error) {
    console.error("Error in getAllSubmissions: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getSubmissionsForProblem = async (req, res) => {
  try {
    const userId = req.user.id;
    const problemId = req.params.problemId;

    const userSubmissions = await db
      .select()
      .from(submissions)
      .where(and(eq(submissions.userId, userId), eq(submissions.problemId, problemId)));

    res.status(200).json({
      message: "Submissions retrieved successfully",
      submissions: userSubmissions,
    });
  } catch (error) {
    console.error("Error in getSubmissionsForProblem: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllSubmissionsForProblem = async (req, res) => {
  try {
    const problemId = req.params.problemId;

    const submission = await db
      .select({ count: sql`count(*)` })
      .from(submissions)
      .where(eq(submissions.problemId, problemId));

    const count = Number(submission[0].count);

    res.status(200).json({
      message: "Submissions count retrieved successfully",
      count,
    });
  } catch (error) {
    console.error("Error in getAllSubmissionsForProblem: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getAllSubmissions, getSubmissionsForProblem, getAllSubmissionsForProblem };
