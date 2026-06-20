const express = require("express");
const { createJournal, listJournals } = require("../controllers/journalController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();
router.get("/", requireAuth, listJournals);
router.post("/", requireAuth, createJournal);

module.exports = router;
