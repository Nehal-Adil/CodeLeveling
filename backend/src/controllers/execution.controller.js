import { submitBatch, pollBatchResults, getJudge0languageName } from "../utils/judge0.utils.js";
import { db } from "../db/index.js";
import { submissions } from "../db/schema/submission.js";
import { problems } from "../db/schema/problem.js";
import { problemSolved } from "../db/schema/problemSolved.js";
import { testCaseResults as testCaseResultsTable } from "../db/schema/testCaseResult.js";
import { eq } from "drizzle-orm";

const MAX_CODE_LENGTH = 50000; // 50 KB

const executeCode = async (req, res) => {
  try {
    // 1. Only extract allowed fields (ignore any user-supplied stdin/expected_outputs/status)
    const { source_code, language_id, problemId } = req.body;
    const userId = req.user.id;

    // 2. Validate problemId, language_id, and source_code
    if (!problemId) {
      return res.status(400).json({ message: "Invalid or missing problemId" });
    }

    const languageName = getJudge0languageName(Number(language_id));
    if (!languageName || languageName === "Unknown") {
      return res.status(400).json({ message: "Unsupported or invalid language_id" });
    }

    if (typeof source_code !== "string" || source_code.trim().length === 0) {
      return res.status(400).json({ message: "Source code cannot be empty" });
    }

    if (source_code.length > MAX_CODE_LENGTH) {
      return res.status(400).json({ message: "Source code exceeds maximum allowed size" });
    }

    // 3. Retrieve test cases directly from PostgreSQL
    const [problem] = await db
      .select({ id: problems.id, testcases: problems.testcases })
      .from(problems)
      .where(eq(problems.id, problemId))
      .limit(1);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const dbTestcases = problem.testcases;
    if (!Array.isArray(dbTestcases) || dbTestcases.length === 0) {
      return res.status(500).json({ message: "Problem has no test cases configured" });
    }

    // 4. Prepare Judge0 batch from trusted DB test cases
    const judge0Submissions = dbTestcases.map(({ input, output }) => ({
      source_code,
      language_id: Number(language_id),
      stdin: String(input).trimEnd() + "\n",
      expected_output: String(output).trimEnd() + "\n",
    }));

    const submitResponse = await submitBatch(judge0Submissions);
    const tokens = submitResponse.map((item) => item.token);
    const results = await pollBatchResults(tokens);

    // 5. Analyze results
    let allPassed = true;
    const detailedResults = results.map((result, index) => {
      const stdout = result.stdout?.trim() ?? "";
      const expected_output = String(dbTestcases[index].output).trim();
      const passed = result.status.id === 3 && stdout === expected_output;

      if (!passed) allPassed = false;

      return {
        testCase: index + 1,
        passed,
        stdout,
        expected: expected_output,
        stderr: result.stderr || null,
        compile_output: result.compile_output || null,
        status: result.status.description,
        memory: result.memory ? `${result.memory} KB` : undefined,
        time: result.time ? `${result.time} s` : undefined,
      };
    });

    // 6. Store submission summary in DB
    const [submission] = await db
      .insert(submissions)
      .values({
        userId,
        problemId,
        sourceCode: JSON.stringify(source_code), // jsonb column in schema
        language: languageName,
        stdin: dbTestcases.map((tc) => tc.input).join("\n"),
        stdout: JSON.stringify(detailedResults.map((r) => r.stdout)),
        stderr: detailedResults.some((r) => r.stderr)
          ? JSON.stringify(detailedResults.map((r) => r.stderr))
          : null,
        compileOutput: detailedResults.some((r) => r.compile_output)
          ? JSON.stringify(detailedResults.map((r) => r.compile_output))
          : null,
        status: allPassed ? "ACCEPTED" : "FAILED",
        memory: detailedResults.some((r) => r.memory)
          ? JSON.stringify(detailedResults.map((r) => r.memory))
          : null,
        time: detailedResults.some((r) => r.time)
          ? JSON.stringify(detailedResults.map((r) => r.time))
          : null,
      })
      .returning();

    // 7. Mark problem solved ONLY when all DB test cases pass
    if (allPassed) {
      await db
        .insert(problemSolved)
        .values({ userId, problemId })
        .onConflictDoNothing({
          target: [problemSolved.userId, problemSolved.problemId],
        });
    }

    // 8. Save individual test case results
    const testCaseResults = detailedResults.map((result) => ({
      submissionId: submission.id,
      testCase: result.testCase,
      passed: result.passed,
      stdout: result.stdout,
      expected: result.expected,
      stderr: result.stderr,
      compileOutput: result.compile_output,
      status: result.status,
      memory: result.memory,
      time: result.time,
    }));

    await db.insert(testCaseResultsTable).values(testCaseResults);

    const submissionWithTestCase = await db
      .select({ submission: submissions, testCases: testCaseResultsTable })
      .from(submissions)
      .leftJoin(testCaseResultsTable, eq(testCaseResultsTable.submissionId, submissions.id))
      .where(eq(submissions.id, submission.id));

    res.status(200).json({
      success: true,
      message: "Code executed successfully",
      submission: submissionWithTestCase,
    });
  } catch (error) {
    console.error("Error in executeCode:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export { executeCode };
