import { submitBatch, pollBatchResults, getJudge0languageName } from "../utils/judge0.utils.js";
import { db } from "../db/index.js";
import { submissions } from "../db/schema/submission.js";
import { problemSolved } from "../db/schema/problemSolved.js";
import { testCaseResults as testCaseResultsTable } from "../db/schema/testCaseResult.js";
import { eq } from "drizzle-orm";

const executeCode = async (req, res) => {
  try {
    const { source_code, language_id, stdin, expected_outputs, problemId } = req.body;

    const userId = req.user.id;
    console.log("REQ.USER: ", req.user);

    // 1. validate test cases
    if (
      !Array.isArray(stdin) ||
      stdin.length === 0 ||
      !Array.isArray(expected_outputs) ||
      expected_outputs.length !== stdin.length
    ) {
      return res.status(400).json({ message: "Invalid or missing test cases" });
    }

    // 2. prepare each test case for judge0
    const judge0Submissions = stdin.map((input, index) => ({
      source_code,
      language_id,
      stdin: input,
    }));

    // 3. send batch of submissions to judge0
    const submitResponse = await submitBatch(judge0Submissions);

    const tokens = submitResponse.map((res) => res.token);

    // 4. poll judge0 for results
    const results = await pollBatchResults(tokens);

    console.log("Result ------->");
    console.log(results);

    // Analyze results
    let allPassed = true;
    const detailedResults = results.map((result, index) => {
      const stdout = result.stdout?.trim();
      const expected_output = expected_outputs[index]?.trim();
      const passed = stdout === expected_output;

      if (!passed) allPassed = false;

      console.log(`Testcase #${index + 1}`);
      console.log(`Input ${stdin[index]}`);
      console.log(`Expected Output for testcase ${expected_output}`);
      console.log(`Actual Output ${stdout}`);

      console.log(`Matched: ${passed} \n`);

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
    console.log(detailedResults);

    // store submission summary in db
    const [submission] = await db
      .insert(submissions)
      .values({
        userId,
        problemId,
        sourceCode: source_code,
        language: getJudge0languageName(language_id),
        stdin: stdin.join("\n"),
        stdout: JSON.stringify(detailedResults.map((result) => result.stdout)),
        stderr: detailedResults.some((result) => result.stderr)
          ? JSON.stringify(detailedResults.map((result) => result.stderr))
          : null,
        compileOutput: detailedResults.some((result) => result.compile_output)
          ? JSON.stringify(detailedResults.map((result) => result.compile_output))
          : null,
        status: allPassed ? "ACCEPTED" : "FAILED",
        memory: detailedResults.some((result) => result.memory)
          ? JSON.stringify(detailedResults.map((result) => result.memory))
          : null,
        time: detailedResults.some((result) => result.time)
          ? JSON.stringify(detailedResults.map((result) => result.time))
          : null,
      })
      .returning();

    // 7. save problem solved status to db
    if (allPassed) {
      await db
        .insert(problemSolved)
        .values({ userId, problemId })
        .onConflictDoNothing({
          target: [problemSolved.userId, problemSolved.problemId],
        });
    }

    // 8. save individual test case results to db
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

    // .submission.findUnique({
    //   where: { id: submission.id },
    //   include: { testCases: true },
    // });

    res.status(200).json({
      success: true,
      message: "Code executed successfully",
      submission: submissionWithTestCase,
    });
  } catch (error) {
    console.log("Error in executeCode: ", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export { executeCode };
