const Journal = require("../models/Journal");
const PersonalitySnapshot = require("../models/PersonalitySnapshot");

const { analyzeJournal } = require("../services/analysisService");
const { analyzeJournalWithAI } = require("../services/llmService");
const {
  generateSnapshot,
} = require("../services/personalitySnapshotService");

async function createJournal(req, res) {
  const { content, moodTag } = req.body;

  if (!content) {
    return res.status(400).json({
      message: "content is required",
    });
  }

  let analysis = null;

  try {
    analysis = await analyzeJournalWithAI(content);
  } catch (_error) {
    analysis = null;
  }

  if (!analysis) {
    analysis = analyzeJournal(content);
  }

  const journal = await Journal.create({
    userId: req.user.sub,
    content,
    moodTag: moodTag || "neutral",
    analysis,
  });

  const snapshot = generateSnapshot(analysis);

  await PersonalitySnapshot.create({
    userId: req.user.sub,
    ...snapshot,
  });

  return res.status(201).json({
    journal,
    snapshot,
  });
}

async function listJournals(req, res) {
  const journals = await Journal.find({
    userId: req.user.sub,
  })
    .sort({ createdAt: -1 })
    .limit(50);

  return res.json(journals);
}

module.exports = {
  createJournal,
  listJournals,
};