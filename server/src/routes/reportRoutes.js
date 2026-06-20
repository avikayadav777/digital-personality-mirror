const express = require("express");
const { requireAuth } = require("../middleware/authMiddleware");
const {
  generateReport,
  listReports,
  generatePrediction,
  listPredictions,
} = require("../controllers/reportController");

const router = express.Router();
router.get("/reports", requireAuth, listReports);
router.post("/reports", requireAuth, generateReport);
router.get("/predictions", requireAuth, listPredictions);
router.post("/predictions", requireAuth, generatePrediction);

module.exports = router;
