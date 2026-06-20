const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const { createVoiceAnalysis, listVoiceAnalysis } = require("../controllers/voiceController");

const router = express.Router();
router.get("/", requireAuth, listVoiceAnalysis);
router.post("/", requireAuth, createVoiceAnalysis);

module.exports = router;
