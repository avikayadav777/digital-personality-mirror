const Journal = require("../models/Journal");
const TypingSession = require("../models/TypingSession");
const VoiceAnalysis = require("../models/VoiceAnalysis");
const AnalyticsReport = require("../models/AnalyticsReport");
const BehavioralPrediction = require("../models/BehavioralPrediction");
const { analyzeJournalWithAI } = require("../services/llmService");

const DISCLAIMER = "Insights are behavioral interpretations and not medical evaluations.";

async function generateReport(req, res) {
  const period = req.body.period === "monthly" ? "monthly" : "weekly";
  const days = period === "monthly" ? 30 : 7;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [journals, typing, voice] = await Promise.all([
    Journal.find({ userId: req.user.sub, createdAt: { $gte: since } }),
    TypingSession.find({ userId: req.user.sub, createdAt: { $gte: since } }),
    VoiceAnalysis.find({ userId: req.user.sub, createdAt: { $gte: since } }),
  ]);

  const avg = (arr, key) =>
    arr.length ? Math.round(arr.reduce((s, item) => s + (item[key] || 0), 0) / arr.length) : 0;
  const avgPos = avg(journals.map((j) => j.analysis || {}), "positivity");
  const avgStress = avg(journals.map((j) => j.analysis || {}), "stress");
  const avgHesitation = avg(typing, "hesitationScore");
  const avgToneStability = avg(voice, "toneStability");

  let summary = `In the last ${days} days, your signals show ${avgPos >= 60 ? "higher positivity" : "mixed positivity"} with ${avgStress >= 55 ? "elevated stress cues" : "manageable stress cues"} and ${avgHesitation >= 50 ? "increased typing hesitation" : "stable typing rhythm"}.`;
  if (journals.length > 0) {
    try {
      const ai = await analyzeJournalWithAI(
        `Create a ${period} behavioral summary for these metrics: positivity ${avgPos}, stress ${avgStress}, hesitation ${avgHesitation}, tone stability ${avgToneStability}.`
      );
      if (ai?.insight) summary = ai.insight;
    } catch (_error) {
      // Keep deterministic fallback summary.
    }
  }
  const highlights = [
    `Average positivity: ${avgPos}`,
    `Average stress: ${avgStress}`,
    `Typing hesitation score: ${avgHesitation}`,
    `Voice tone stability: ${avgToneStability}`,
  ];

  const report = await AnalyticsReport.create({
    userId: req.user.sub,
    period,
    summary,
    highlights,
    disclaimer: DISCLAIMER,
  });

  return res.status(201).json(report);
}

async function listReports(req, res) {
  const reports = await AnalyticsReport.find({ userId: req.user.sub }).sort({ createdAt: -1 }).limit(12);
  return res.json(reports);
}

async function generatePrediction(req, res) {
  const recentTyping = await TypingSession.find({ userId: req.user.sub }).sort({ createdAt: -1 }).limit(10);
  const avgHesitation =
    recentTyping.length > 0
      ? Math.round(recentTyping.reduce((sum, s) => sum + (s.hesitationScore || 0), 0) / recentTyping.length)
      : 0;

  let forecast = "Focus consistency may remain stable if your current interaction rhythm continues.";
  if (avgHesitation > 55) {
    forecast =
      "Current patterns suggest focus consistency may decline if high hesitation sessions continue this week.";
  }
  try {
    const ai = await analyzeJournalWithAI(
      `Generate one short 7-day forecast from hesitation score ${avgHesitation} using responsible non-medical language.`
    );
    if (ai?.insight) forecast = ai.insight;
  } catch (_error) {
    // Keep fallback forecast.
  }

  const prediction = await BehavioralPrediction.create({
    userId: req.user.sub,
    forecast,
    confidenceScore: Math.min(85, 45 + Math.round(avgHesitation / 2)),
    horizonDays: 7,
    disclaimer: DISCLAIMER,
  });

  return res.status(201).json(prediction);
}

async function listPredictions(req, res) {
  const predictions = await BehavioralPrediction.find({ userId: req.user.sub })
    .sort({ createdAt: -1 })
    .limit(12);
  return res.json(predictions);
}

module.exports = { generateReport, listReports, generatePrediction, listPredictions };
