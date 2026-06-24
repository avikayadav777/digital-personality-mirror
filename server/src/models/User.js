const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
    },

    // ---------------- SaaS PLAN SYSTEM ----------------
    plan: {
      type: String,
      enum: ["free", "pro", "elite"],
      default: "free",
    },

    subscriptionStatus: {
      type: String,
      enum: ["active", "inactive", "canceled"],
      default: "inactive",
    },

    stripeCustomerId: {
      type: String,
    },

    // ---------------- USAGE CONTROL ----------------
    dailyUsage: {
      type: Number,
      default: 0,
    },

    lastReset: {
      type: Date,
      default: Date.now,
    },

    // ---------------- AUTH (ENTERPRISE) ----------------
    refreshToken: {
      type: String,
      default: null,
    },

    tokenVersion: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);