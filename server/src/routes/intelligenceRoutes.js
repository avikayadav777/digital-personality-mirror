const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/authMiddleware");

router.post("/ask", requireAuth, async (req, res) => {
  const { question, context } = req.body;

  // SIMPLE INTELLIGENCE ENGINE (upgrade later to GPT)
  const score =
    (context?.stats?.avgPositivity || 0) +
    (context?.career?.internshipReadiness || 0);

  let answer = "I am analyzing your system state.";

  if (question.toLowerCase().includes("career")) {
    answer = `Your career readiness is ${context?.career?.internshipReadiness || 0}%.`;
  }

  if (question.toLowerCase().includes("stress")) {
    answer = `Your system stress is ${
      context?.digitalTwin?.emotionalStability || 50
    }% stable.`;
  }

  if (question.toLowerCase().includes("future")) {
    answer =
      score > 120
        ? "High growth trajectory detected."
        : "Moderate growth pattern detected.";
  }

  res.json({ answer });
});

module.exports = router;