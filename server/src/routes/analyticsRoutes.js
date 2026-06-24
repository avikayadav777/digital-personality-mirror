const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controllers/analyticsController");
const { requireAuth } = require("../middleware/authMiddleware");

// ---------------- ANALYTICS ROUTE ----------------
router.get("/dashboard", requireAuth, getDashboard);

module.exports = router;