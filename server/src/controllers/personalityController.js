const Journal = require("../models/Journal");
const { generatePersonalitySummary } = require("../services/personalityAI");

async function getPersonality(req, res) {
  try {
    const userId = req.user?.id || req.user?.sub;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized - user not found in token",
      });
    }

    const journals = await Journal.find({
      userId,
    }).sort({ createdAt: -1 });

    if (!journals.length) {
      return res.json({
        summary:
          "No journal entries found. Start writing reflections to generate personality insights.",
        totalJournals: 0,
      });
    }

    const journalText = journals
      .map((j) => j.content)
      .filter(Boolean)
      .join("\n\n");

    let summary;

    try {
      summary = await generatePersonalitySummary(journalText);
    } catch (err) {
      console.error("AI summary failed:", err);

      summary =
        "Unable to generate AI summary. Showing fallback analysis based on available data.";
    }

    return res.json({
      summary,
      totalJournals: journals.length,
    });
  } catch (err) {
    console.error("Personality Controller Error:", err);

    return res.status(500).json({
      message: "Failed to generate personality analysis",
      error: err.message,
    });
  }
}

module.exports = {
  getPersonality,
};