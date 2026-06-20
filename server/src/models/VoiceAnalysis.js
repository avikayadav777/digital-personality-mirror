const mongoose = require("mongoose");

const voiceAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    speechSpeedWpm: { type: Number, default: 0 },
    silenceGaps: { type: Number, default: 0 },
    avgSilenceMs: { type: Number, default: 0 },
    toneStability: { type: Number, default: 0 },
    insight: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VoiceAnalysis", voiceAnalysisSchema);
