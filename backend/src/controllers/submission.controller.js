import { db } from "../config/db.js";

const getAllSubmissions = async (req, res) => {
  try {
    const userId = req.user.id;

    const submissions = await db.submission.findMany({
      where: { userId: userId },
    });

    res.status(200).json({
      message: "Submissions retrieved successfully",
      submissions,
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

    const submissions = await db.submission.findMany({
      where: { userId: userId, problemId: problemId },
    });

    res.status(200).json({
      message: "Submissions retrieved successfully",
      submissions,
    });
  } catch (error) {
    console.error("Error in getSubmissionsForProblem: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllSubmissionsForProblem = async (req, res) => {
  try {
    const problemId = req.params.problemId;

    const submission = await db.submission.count({
      where: { problemId: problemId },
    });

    res.status(200).json({
      message: "Submissions count retrieved successfully",
      count: submission,
    });
  } catch (error) {
    console.error("Error in getAllSubmissionsForProblem: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export { getAllSubmissions, getSubmissionsForProblem, getAllSubmissionsForProblem };
