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

const getJudge0Headers = () => {
  const headers = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY) {
    headers["X-Auth-Token"] = process.env.JUDGE0_API_KEY;
  }
  return headers;
};

export const submitBatch = async (submissions) => {
  try {
    const { data } = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions/batch?base64_encoded=false`,
      { submissions },
      { headers: getJudge0Headers() }
    );

    return data;
  } catch (error) {
    console.error("submitBatch Error:", error.response?.data || error.message);
    throw new Error(`Judge0 batch submission failed: ${error.message}`);
  }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const pollBatchResults = async (tokens) => {
  let attempts = 0;

  while (attempts < 20) {
    const { data } = await axios.get(`${process.env.JUDGE0_API_URL}/submissions/batch`, {
      params: {
        tokens: tokens.join(","),
        base64_encoded: false,
      },
      headers: getJudge0Headers(),
    });

    const results = data.submissions;
    const isAllDone = results.every((result) => result.status.id !== 1 && result.status.id !== 2);

    if (isAllDone) return results;

    attempts++;
    await sleep(1000);
  }

  throw new Error("Judge0 execution timed out");
};
