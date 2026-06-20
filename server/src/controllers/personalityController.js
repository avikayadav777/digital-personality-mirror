const Journal = require("../models/Journal");
const { generatePersonalitySummary } = require("../services/personalityAI");

async function getPersonality(req, res) {
  try {
    const journals = await Journal.find({
      userId: req.user.sub,
    }).sort({ createdAt: -1 });

    if (!journals.length) {
      return res.json({
        summary:
          "No journal entries found. Start writing reflections to generate personality insights.",
      });
    }

    const journalText = journals
      .map((j) => j.content || "")
      .join("\n\n");

    const summary = await generatePersonalitySummary(journalText);

    return res.json({
      summary,
      totalJournals: journals.length,
    });
  } catch (err) {
    console.error("Personality Analysis Error:", err);

    return res.status(500).json({
      message: "Failed to generate personality analysis",
    });
  }
}

module.exports = {
  getPersonality,
};