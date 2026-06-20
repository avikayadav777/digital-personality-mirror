const { OPENAI_API_KEY, OPENAI_MODEL, GEMINI_API_KEY, GEMINI_MODEL } = require("../config/env");

function extractJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function analyzeWithOpenAI(content) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      temperature: 0.2,
      input: [
        {
          role: "system",
          content:
            "You are a behavioral analytics assistant. Return strict JSON only with keys: positivity, stress, confidence, tone, insight, disclaimer. Scores must be 0-100. Never provide diagnosis.",
        },
        {
          role: "user",
          content: `Analyze this reflection:\n\n${content}`,
        },
      ],
    }),
  });

  if (!response.ok) throw new Error(`OpenAI request failed: ${response.status}`);
  const data = await response.json();
  const outputText = data.output_text || "";
  return extractJson(outputText);
}

async function analyzeWithGemini(content) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `Return strict JSON with keys positivity, stress, confidence, tone, insight, disclaimer. Scores 0-100. Never diagnose.\n\nText:\n${content}` }] }],
      generationConfig: { temperature: 0.2 },
    }),
  });

  if (!response.ok) throw new Error(`Gemini request failed: ${response.status}`);
  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return extractJson(text);
}

async function analyzeJournalWithAI(content) {
  if (OPENAI_API_KEY) {
    const result = await analyzeWithOpenAI(content);
    if (result) return result;
  }
  if (GEMINI_API_KEY) {
    const result = await analyzeWithGemini(content);
    if (result) return result;
  }
  return null;
}

module.exports = { analyzeJournalWithAI };
