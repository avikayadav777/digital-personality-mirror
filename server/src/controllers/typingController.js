const TypingSession = require("../models/TypingSession");
const { analyzeTyping } = require("../services/analysisService");

async function createTypingSession(req, res) {
  const payload = req.body;
  const hesitationScore = analyzeTyping(payload);
  const session = await TypingSession.create({
    userId: req.user.sub,
    charsTyped: payload.charsTyped || 0,
    backspaces: payload.backspaces || 0,
    pauses: payload.pauses || 0,
    avgPauseMs: payload.avgPauseMs || 0,
    durationMs: payload.durationMs || 0,
    typingSpeedCpm: payload.typingSpeedCpm || 0,
    hesitationScore,
  });
  return res.status(201).json(session);
}

async function listTypingSessions(req, res) {
  const sessions = await TypingSession.find({ userId: req.user.sub }).sort({ createdAt: -1 }).limit(50);
  return res.json(sessions);
}

module.exports = { createTypingSession, listTypingSessions };
