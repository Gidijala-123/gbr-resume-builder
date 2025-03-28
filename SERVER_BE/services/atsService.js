// server/services/atsService.js
const natural = require("natural");
const stopwords = natural.stopwords;

exports.analyzeATS = (resumeData) => {
  const atsChecks = {
    hasContactInfo:
      !!resumeData.personalInfo?.email && !!resumeData.personalInfo?.phone,
    keywordDensity: {},
    sectionHeadings: [],
  };

  // Keyword analysis
  const text = JSON.stringify(resumeData).toLowerCase();
  const keywords = ["managed", "developed", "improved", "led", "created"];

  keywords.forEach((keyword) => {
    const regex = new RegExp(keyword, "gi");
    atsChecks.keywordDensity[keyword] = (text.match(regex) || []).length;
  });

  // Section checking
  const requiredSections = ["experience", "education", "skills"];
  requiredSections.forEach((section) => {
    atsChecks.sectionHeadings.push({
      section,
      present: resumeData[section]?.length > 0,
    });
  });

  return atsChecks;
};
