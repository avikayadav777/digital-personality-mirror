const Journal = require("../models/Journal");
const TypingSession = require("../models/TypingSession");

async function getDashboard(req, res) {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const [journals, typing] = await Promise.all([
      Journal.find({ userId }).sort({ createdAt: 1 }).limit(100),
      TypingSession.find({ userId }).sort({ createdAt: 1 }).limit(100),
    ]);

    const moodTimeline = journals.map((j) => ({
      date: j.createdAt.toISOString().slice(0, 10),
      positivity: j.analysis?.positivity || 0,
      stress: j.analysis?.stress || 0,
      confidence: j.analysis?.confidence || 0,
    }));

    const typingTimeline = typing.map((t) => ({
      date: t.createdAt.toISOString().slice(0, 10),
      speed: t.typingSpeedCpm || 0,
      hesitation: t.hesitationScore || 0,
      pauses: t.pauses || 0,
    }));

    const stats = {
      journalsCount: journals.length,
      typingSessionsCount: typing.length,
      avgPositivity:
        journals.length > 0
          ? Math.round(
              journals.reduce(
                (sum, j) => sum + (j.analysis?.positivity || 0),
                0
              ) / journals.length
            )
          : 0,
    };

    const latestInsight =
      journals[journals.length - 1]?.analysis?.insight ||
      "Start writing journals to generate insights.";

    return res.json({
      moodTimeline,
      typingTimeline,
      stats,
      latestInsight,
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
    return res.status(500).json({
      message: "Dashboard failed",
      error: err.message,
    });
  }
}

module.exports = { getDashboard };