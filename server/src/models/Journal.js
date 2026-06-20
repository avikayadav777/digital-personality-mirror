const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    content: { type: String, required: true, trim: true },
    moodTag: { type: String, default: "neutral" },
    analysis: {
      positivity: Number,
      stress: Number,
      confidence: Number,
      tone: String,
      insight: String,
      disclaimer: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Journal", journalSchema);
