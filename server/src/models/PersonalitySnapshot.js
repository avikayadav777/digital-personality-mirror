const mongoose = require("mongoose");

const snapshotSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    identity: {
      personalityType: String,
      identitySummary: String,
      traits: {
        focus: Number,
        discipline: Number,
        confidence: Number,
        growth: Number,
        stress: Number,
      },
    },

    moodAvg: {
      positivity: Number,
      stress: Number,
      confidence: Number,
    },

    metadata: {
      journalCount: Number,
      typingCount: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PersonalitySnapshot", snapshotSchema);