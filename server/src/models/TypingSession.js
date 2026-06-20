const mongoose = require("mongoose");

const typingSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    charsTyped: { type: Number, default: 0 },
    backspaces: { type: Number, default: 0 },
    pauses: { type: Number, default: 0 },
    avgPauseMs: { type: Number, default: 0 },
    durationMs: { type: Number, default: 0 },
    typingSpeedCpm: { type: Number, default: 0 },
    hesitationScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("TypingSession", typingSessionSchema);
