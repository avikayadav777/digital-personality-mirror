const Journal = require("../models/Journal");
const TypingSession = require("../models/TypingSession");

async function getDashboard(req, res) {
  const [journals, typing] = await Promise.all([
    Journal.find({ userId: req.user.sub }).sort({ createdAt: 1 }).limit(100),
    TypingSession.find({ userId: req.user.sub }).sort({ createdAt: 1 }).limit(100),
  ]);

  const moodTimeline = journals.map((j) => ({
    date: j.createdAt.toISOString().slice(0, 10),
    positivity: j.analysis?.positivity ?? 0,
    stress: j.analysis?.stress ?? 0,
    confidence: j.analysis?.confidence ?? 0,
  }));

  const typingTimeline = typing.map((t) => ({
    date: t.createdAt.toISOString().slice(0, 10),
    speed: t.typingSpeedCpm,
    hesitation: t.hesitationScore,
    pauses: t.pauses,
  }));

  const latestInsight =
    journals[journals.length - 1]?.analysis?.insight ||
    "Add your first journal entry to generate personalized behavioral insight.";

  return res.json({
    moodTimeline,
    typingTimeline,
    stats: {
      journalsCount: journals.length,
      typingSessionsCount: typing.length,
      avgPositivity:
        journals.length > 0
          ? Math.round(journals.reduce((sum, j) => sum + (j.analysis?.positivity || 0), 0) / journals.length)
          : 0,
    },
    latestInsight,
    disclaimer: "Insights are behavioral interpretations and not medical evaluations.",
  });
}

module.exports = { getDashboard };
