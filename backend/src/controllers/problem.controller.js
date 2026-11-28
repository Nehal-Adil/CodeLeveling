import { db } from "../db/index.js";
import { problems } from "../db/schema/problem.js";
import { and, eq } from "drizzle-orm";
import { problemSolved } from "../db/schema/problemSolved.js";
import { getJudge0languageId, pollBatchResults, submitBatch } from "../utils/judge0.utils.js";

const publicProblemFields = {
  id: problems.id,
  title: problems.title,
  description: problems.description,
  difficulty: problems.difficulty,
  tags: problems.tags,
  userId: problems.userId,
  example: problems.example,
  constraints: problems.constraints,
  hints: problems.hints,
  editorial: problems.editorial,
  codeSnippets: problems.codeSnippets,
  createdAt: problems.createdAt,
  updatedAt: problems.updatedAt,
};

const createProblem = async (req, res) => {
  const {
    title,
    description,
    difficulty,
    tags,
    example,
    constraints,
    testcases,
    codeSnippets,
    referenceSolutions,
  } = req.body;

  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Unauthorized - User is not an admin" });
  }

  try {
    for (const [language, solutionCode] of Object.entries(referenceSolutions)) {
      const languageId = getJudge0languageId(language);
      // console.log("languageId: ", languageId);

      if (!languageId) {
        return res.status(400).json({ message: `${language} is not supperted yet` });
      }

      const submission = testcases.map(({ input, output }) => ({
        source_code: solutionCode,
        language_id: languageId,
        stdin: input.trimEnd() + "\n",
        expected_output: output.trimEnd() + "\n",
      }));

      const submissionResults = await submitBatch(submission);

      const tokens = submissionResults.map((res) => res.token);

      const results = await pollBatchResults(tokens);

      for (let i = 0; i < results.length; i++) {
        const result = results[i];
        console.log("Result------", result);

        if (result.status.id !== 3) {
          return res
            .status(400)
            .json({ message: `Testcases ${i + 1} failed for language ${language}` });
        }
      }

      console.log(`✅ All test cases for ${language} passed`);
    }
    // save problem to db
    const [newProblem] = await db
      .insert(problems)
      .values({
        title,
        description,
        difficulty,
        tags,
        example,
        constraints,
        testcases,
        codeSnippets,
        referenceSolutions,
        userId: req.user.id,
      })
      .returning();

    res.status(201).json({
      success: true,
      message: "Problem created successfully",
      problem: newProblem,
    });
  } catch (error) {
    console.error("Error in createProblem:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getAllProblems = async (req, res) => {
  try {
    const rows = await db
      .select({ problem: publicProblemFields, solved: problemSolved })
      .from(problems)
      .leftJoin(
        problemSolved,
        and(eq(problemSolved.problemId, problems.id), eq(problemSolved.userId, req.user.id))
      );

    // If you want Prisma-like shape (each problem with solvedBy array)
    const grouped = {};

    for (const row of rows) {
      const id = row.problem.id;

      if (!grouped[id]) {
        grouped[id] = { ...row.problem, solvedBy: [] };
      }

      if (row.solved) {
        grouped[id].solvedBy.push(row.solved);
      }
    }

    const allProblems = Object.values(grouped);

    if (allProblems.length === 0) {
      return res.status(404).json({ message: "No problems found" });
    }

    res.status(200).json({
      success: true,
      message: "Problems retrieved successfully",
      problems: allProblems,
    });
  } catch (error) {
    console.log("Error in getAllProblems: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProblemById = async (req, res) => {
  const { id } = req.params;

  try {
    const [problem] = await db
      .select(publicProblemFields)
      .from(problems)
      .where(eq(problems.id, id))
      .limit(1);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    res.status(200).json({
      success: true,
      message: "Problem retrieved successfully",
      problem,
    });
  } catch (error) {
    console.log("Error in getProblemById: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const updateProblem = async (req, res) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Unauthorized - User is not an admin" });
  }

  const { id } = req.params;
  const {
    title,
    description,
    difficulty,
    tags,
    example,
    constraints,
    testcases,
    codeSnippets,
    referenceSolutions,
  } = req.body;

  try {
    const [problem] = await db
      .update(problems)
      .set({
        title,
        description,
        difficulty,
        tags,
        example,
        constraints,
        testcases,
        codeSnippets,
        referenceSolutions,
      })
      .where(eq(problems.id, id))
      .returning();

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    res.status(200).json({
      success: true,
      message: "Problem updated successfully",
      problem,
    });
  } catch (error) {
    console.log("Error in updateProblem: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteProblem = async (req, res) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Unauthorized - User is not an admin" });
  }

  const { id } = req.params;

  try {
    const [problem] = await db.select().from(problems).where(eq(problems.id, id)).limit(1);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    await db.delete(problems).where(eq(problems.id, id));

    res.status(200).json({
      success: true,
      message: "Problem deleted successfully",
      problem,
    });
  } catch (error) {
    console.log("Error in deleteProblem: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getSolvedProblemsByUser = async (req, res) => {
  try {
    const solvedProblems = await db
      .select({
        problem: publicProblemFields,
        solved: problemSolved,
      })
      .from(problems)
      .innerJoin(problemSolved, eq(problemSolved.problemId, problems.id))
      .where(eq(problemSolved.userId, req.user.id));

    // .problem.findMany({
    //   where: { solvedBy: { some: { userId: req.user.id } } },
    //   include: { solvedBy: { where: { userId: req.user.id } } },
    // });

    res.status(200).json({
      success: true,
      message: "Solved problems retrieved successfully",
      problems: solvedProblems,
    });
  } catch (error) {
    console.log("Error in getSolvedProblemsByUser: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export {
  createProblem,
  getAllProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
  getSolvedProblemsByUser,
};
