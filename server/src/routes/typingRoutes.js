const express = require("express");
const { createTypingSession, listTypingSessions } = require("../controllers/typingController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/", requireAuth, listTypingSessions);
router.post("/", requireAuth, createTypingSession);

module.exports = router;
