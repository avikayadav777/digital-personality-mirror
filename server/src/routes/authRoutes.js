const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  refresh,
  logout,
} = require("../controllers/authController");

// ---------------- AUTH ROUTES ----------------

// Register user
router.post("/signup", signup);

// Login user
router.post("/login", login);

// Refresh access token (enterprise auth)
router.post("/refresh", refresh);

// Logout user
router.post("/logout", logout);

module.exports = router;