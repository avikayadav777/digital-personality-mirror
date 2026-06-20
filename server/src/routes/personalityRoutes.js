const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const {
  getPersonality,
} = require("../controllers/personalityController");

const router = express.Router();

router.get("/", requireAuth, getPersonality);

module.exports = router;