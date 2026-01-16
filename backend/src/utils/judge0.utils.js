import axios from "axios";

export const getJudge0languageId = (language) => {
  const languageMap = {
    PYTHON: 71,
    JAVA: 62,
    JAVASCRIPT: 63,
  };

  return languageMap[language.toUpperCase()];
};

export const getJudge0languageName = (languageId) => {
  const language_name = {
    74: "TYPESCRIPT",
    71: "PYTHON",
    62: "JAVA",
    63: "JAVASCRIPT",
  };

  return language_name[languageId] || "Unknown";
};

export const submitBatch = async (submissions) => {
  try {
    console.log("Submitting payload:", JSON.stringify({ submissions }, null, 2));
    console.log("Submitting batch with: ", submissions.length, "submissions");

    const { data } = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions/batch?base64_encoded=false`,
      { submissions }
    );

    console.log("Submission Results: ", data);

    return data; // [{token}, {token}, {token}]
  } catch (error) {
    console.error("submitBatch Error:", error.response?.data || error.message);
    throw new Error(`Judge0 batch submission failed: ${error.message}`);
  }
};

const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const pollBatchResults = async (tokens) => {
  while (true) {
    const { data } = await axios.get(`${process.env.JUDGE0_API_URL}/submissions/batch`, {
      params: {
        tokens: tokens.join(","),
        base64_encoded: false,
      },
    });

    console.log("Poll Batch Results: ", data);

    const results = data.submissions;

    const isAllDone = results.every((result) => result.status.id !== 1 && result.status.id !== 2);

    if (isAllDone) return results;

    await sleep(1000);
  }
};
