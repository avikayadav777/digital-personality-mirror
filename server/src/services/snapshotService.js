async function createSnapshot(userId, journals, typing) {
  // lightweight AI memory snapshot (no DB dependency required)

  const lastJournal = journals[journals.length - 1];

  const snapshot = {
    userId,
    timestamp: new Date(),
    mood:
      lastJournal?.analysis?.positivity > 60
        ? "positive"
        : lastJournal?.analysis?.stress > 60
        ? "stressed"
        : "neutral",
    journalCount: journals.length,
    typingSessions: typing.length,
  };

  console.log("📸 Snapshot created:", snapshot);

  return snapshot;
}

module.exports = { createSnapshot };
