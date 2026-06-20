const express = require("express");
const {
  signup,
  login,
  refresh,
  me,
  logout,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const { requireAuth } = require("../middleware/authMiddleware");
const { authLimiter, loginLimiter, forgotPasswordLimiter } = require("../middleware/authRateLimiters");
const { issueCsrfToken, requireCsrf } = require("../middleware/csrfMiddleware");

const router = express.Router();
router.get("/csrf-token", issueCsrfToken);
router.post("/signup", authLimiter, requireCsrf, signup);
router.post("/login", loginLimiter, requireCsrf, login);
router.post("/refresh", authLimiter, requireCsrf, refresh);
router.post("/logout", authLimiter, requireCsrf, logout);
router.post("/forgot-password", forgotPasswordLimiter, requireCsrf, forgotPassword);
router.post("/reset-password", authLimiter, requireCsrf, resetPassword);
router.get("/me", requireAuth, me);

module.exports = router;
