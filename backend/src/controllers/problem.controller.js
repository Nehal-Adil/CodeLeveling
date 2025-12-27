import { db } from "../config/db.js";
import { getJudge0languageId, pollBatchResults, submitBatch } from "../utils/judge0.utils.js";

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

        // console.log(`Testcase ${i+1} and language ${language} -------- result ${JSON.stringify(result.status.description)}`)

        if (result.status.id !== 3) {
          return res
            .status(400)
            .json({ message: `Testcases ${i + 1} failed for language ${language}` });
        }
      }

      console.log(`✅ All test cases for ${language} passed`);
    }
    // save problem to db
    const newProblem = await db.problem.create({
      data: {
        title,
        description,
        difficulty,
        tags,
        example,
        constraints,
        codeSnippets,
        referenceSolutions,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Problem created successfully",
      problem: newProblem,
    });
  } catch (error) {
    console.log("Error in createProblem: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }

  // enhancement: convert submission to chunks of 20
};

const getAllProblems = async (req, res) => {
  try {
    const problems = await db.problem.findMany();

    if (!problems) {
      return res.status(404).json({ message: "No problems found" });
    }

    res.status(200).json({
      success: true,
      message: "Problems retrieved successfully",
      problems,
    });
  } catch (error) {
    console.log("Error in getAllProblems: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getProblemById = async (req, res) => {
  const { id } = req.params;

  try {
    const problem = await db.problem.findUnique({
      where: { id },
    });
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
    const problem = await db.problem.update({
      where: { id },
      data: {
        title,
        description,
        difficulty,
        tags,
        example,
        constraints,
        testcases,
        codeSnippets,
        referenceSolutions,
      },
    });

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
  const { id } = req.params;

  try {
    const problem = await db.problem.findUnique({
      where: { id },
    });
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    await db.problem.delete({
      where: { id },
    });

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
    const problems = await db.problem.findMany({
      where: { solvedBy: { some: { userId: req.user.id } } },
      include: { solvedBy: { where: { userId: req.user.id } } },
    });

    res.status(200).json({
      success: true,
      message: "Solved problems retrieved successfully",
      problems,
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
