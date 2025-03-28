// server/services/aiService.js
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.getAISuggestions = async (text, section) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // Updated model name
      messages: [
        {
          role: "user",
          content: `Improve this resume ${section} section: ${text}`,
        },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content.trim();
  } catch (err) {
    console.error("OpenAI API Error:", err);
    throw new Error("AI service unavailable");
  }
};
