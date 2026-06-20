const mongoose = require("mongoose");

const analyticsReportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    period: { type: String, enum: ["weekly", "monthly"], default: "weekly" },
    summary: { type: String, required: true },
    highlights: [{ type: String }],
    disclaimer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AnalyticsReport", analyticsReportSchema);
