const mongoose = require("mongoose");

const behavioralPredictionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    forecast: { type: String, required: true },
    confidenceScore: { type: Number, default: 0 },
    horizonDays: { type: Number, default: 7 },
    disclaimer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BehavioralPrediction", behavioralPredictionSchema);
