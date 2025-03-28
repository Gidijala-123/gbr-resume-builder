// server/services/analysisService.js
const natural = require("natural");
const tokenizer = new natural.WordTokenizer();

exports.analyzeResume = (resumeData) => {
  // Combine all text content for analysis
  let textContent = "";

  // Personal Info
  if (resumeData.personalInfo) {
    textContent += `${resumeData.personalInfo.name || ""} `;
    textContent += `${resumeData.personalInfo.summary || ""} `;
  }

  // Education
  if (resumeData.education) {
    resumeData.education.forEach((edu) => {
      textContent += `${edu.institution || ""} `;
      textContent += `${edu.degree || ""} `;
      textContent += `${edu.fieldOfStudy || ""} `;
      textContent += `${edu.description || ""} `;
    });
  }

  // Experience
  if (resumeData.experience) {
    resumeData.experience.forEach((exp) => {
      textContent += `${exp.company || ""} `;
      textContent += `${exp.position || ""} `;
      textContent += `${exp.description || ""} `;
    });
  }

  // Skills
  if (resumeData.skills) {
    textContent += resumeData.skills.map((skill) => skill.name).join(" ") + " ";
  }

  // Projects
  if (resumeData.projects) {
    resumeData.projects.forEach((project) => {
      textContent += `${project.name || ""} `;
      textContent += `${project.description || ""} `;
      textContent += `${
        project.technologies ? project.technologies.join(" ") : ""
      } `;
    });
  }

  // Basic analysis
  const tokens = tokenizer.tokenize(textContent);
  const wordCount = tokens.length;
  const uniqueWords = [...new Set(tokens)].length;

  // Check for important sections
  const hasExperience =
    resumeData.experience && resumeData.experience.length > 0;
  const hasEducation = resumeData.education && resumeData.education.length > 0;
  const hasSkills = resumeData.skills && resumeData.skills.length > 0;

  // Calculate score (simplified for example)
  let score = 50; // Base score

  if (hasExperience) score += 15;
  if (hasEducation) score += 15;
  if (hasSkills) score += 10;
  if (wordCount > 300) score += 5;
  if (wordCount > 500) score += 5;

  // Generate feedback
  const feedback = [];

  if (!hasExperience) feedback.push("Consider adding work experience section");
  if (!hasEducation) feedback.push("Education section is missing");
  if (!hasSkills) feedback.push("Skills section would strengthen your resume");
  if (wordCount < 200)
    feedback.push(
      "Your resume seems quite short. Consider adding more details"
    );
  if (wordCount > 800)
    feedback.push("Your resume might be too long. Try to keep it concise");

  return {
    score: Math.min(100, score),
    feedback,
    metrics: {
      wordCount,
      uniqueWords,
      hasExperience,
      hasEducation,
      hasSkills,
    },
  };
};
