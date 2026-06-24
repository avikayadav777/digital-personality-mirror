const Journal = require("../models/Journal");
const TypingSession = require("../models/TypingSession");
const PersonalitySnapshot = require("../models/PersonalitySnapshot");
const { getCache, setCache } = require("./cacheService");
const { generateIdentity } = require("./identityEngine");
const { generateDigitalTwin } = require("./digitalTwinService");
const { generateCareerProfile } = require("./careerEngine");
const { createSnapshot } = require("./snapshotService");

async function buildDashboard(userId) {
  if (!userId) throw new Error("Unauthorized user");

  // ---------------- CACHE KEY ----------------
  const cacheKey = `dashboard:${userId}`;

  // ---------------- CHECK CACHE FIRST ----------------
  const cached = await getCache(cacheKey);
  if (cached) {
    return cached;
  }

  // ---------------- FETCH DATA ----------------
  const [journals, typing, snapshots] = await Promise.all([
    Journal.find({ userId }).sort({ createdAt: 1 }).limit(100),
    TypingSession.find({ userId }).sort({ createdAt: 1 }).limit(100),
    PersonalitySnapshot.find({ userId }).limit(20),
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

  const identity = generateIdentity(journals);
  const digitalTwin = generateDigitalTwin(journals, snapshots);
  const career = generateCareerProfile(journals, identity);

  const latestInsight =
    journals.at(-1)?.analysis?.insight ||
    "Start writing journals to generate insights.";

  // ---------------- RESULT ----------------
  const result = {
    moodTimeline,
    typingTimeline,
    stats,
    latestInsight,
    identity,
    digitalTwin,
    career,
    disclaimer: "Behavioral AI estimates, not medical advice.",
  };

  // ---------------- SAVE CACHE ----------------
  await setCache(cacheKey, result, 120); // 2 min cache

  return result;
}

module.exports = {
  buildDashboard,
};