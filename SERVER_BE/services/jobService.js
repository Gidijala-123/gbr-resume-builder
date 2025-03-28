// server/services/jobService.js
const axios = require("axios");

exports.findMatchingJobs = async (resumeData) => {
  try {
    const response = await axios.get("https://api.indeed.com/ads/apisearch", {
      params: {
        publisher: process.env.INDEED_PUBLISHER_ID,
        q: resumeData.skills.join(" "),
        l: resumeData.location,
        format: "json",
        v: "2",
      },
    });

    return response.data.results.slice(0, 5);
  } catch (err) {
    console.error("Job matching error:", err);
    return []; // Return empty array on error
  }
};
