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
