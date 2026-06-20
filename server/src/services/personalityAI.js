const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

async function generatePersonalitySummary(journalText) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
You are an expert personality analyst.

Analyze these journal entries.

Return your response in exactly this format:

SUMMARY:
(3-4 sentences)

STRENGTHS:
- point 1
- point 2
- point 3

AREAS FOR GROWTH:
- point 1
- point 2

JOURNALS:
${journalText}
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}

module.exports = {
  generatePersonalitySummary,
};