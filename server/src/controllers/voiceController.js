const VoiceAnalysis = require("../models/VoiceAnalysis");

function buildVoiceInsight({ speechSpeedWpm, silenceGaps, toneStability }) {
  if (speechSpeedWpm < 90 || silenceGaps > 8) {
    return "Speech pacing appears slower with more pauses, which may reflect reduced verbal flow in this session.";
  }
  if (toneStability > 75) {
    return "Voice tone appears stable and consistent, indicating steady communication rhythm in this sample.";
  }
  return "Voice pattern appears mixed, with moderate pacing and variability across the recording.";
}

async function createVoiceAnalysis(req, res) {
  const payload = req.body;
  const insight = buildVoiceInsight(payload);
  const item = await VoiceAnalysis.create({
    userId: req.user.sub,
    speechSpeedWpm: payload.speechSpeedWpm || 0,
    silenceGaps: payload.silenceGaps || 0,
    avgSilenceMs: payload.avgSilenceMs || 0,
    toneStability: payload.toneStability || 0,
    insight,
  });
  return res.status(201).json(item);
}

async function listVoiceAnalysis(req, res) {
  const items = await VoiceAnalysis.find({ userId: req.user.sub }).sort({ createdAt: -1 }).limit(20);
  return res.json(items);
}

module.exports = { createVoiceAnalysis, listVoiceAnalysis };
