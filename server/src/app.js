const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");

// ---------------- SAFE IMPORT HELPER ----------------
function safeRequire(path) {
  try {
    return require(path);
  } catch (err) {
    console.warn(`⚠️ Missing module skipped: ${path}`);
    return null;
  }
}

// ---------------- ROUTES ----------------
const authRoutes = safeRequire("./routes/authRoutes");
const journalRoutes = safeRequire("./routes/journalRoutes");
const analyticsRoutes = safeRequire("./routes/analyticsRoutes");
const personalityRoutes = safeRequire("./routes/personalityRoutes");
const reportRoutes = safeRequire("./routes/reportRoutes");
const typingRoutes = safeRequire("./routes/typingRoutes");
const voiceRoutes = safeRequire("./routes/voiceRoutes");

// ---------------- INIT APP ----------------
const app = express();

// ---------------- CORE MIDDLEWARE ----------------
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

// ---------------- CORS ----------------
app.use(
  cors({
    origin: [process.env.CLIENT_ORIGIN, "http://localhost:5173"],
    credentials: true,
  })
);

// ---------------- RATE LIMIT ----------------
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 120,
  })
);

// ---------------- HEALTH CHECK ----------------
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// ---------------- ROUTE REGISTRATION (SAFE) ----------------
if (authRoutes) app.use("/api/auth", authRoutes);
if (journalRoutes) app.use("/api/journals", journalRoutes);
if (analyticsRoutes) app.use("/api/analytics", analyticsRoutes);
if (personalityRoutes) app.use("/api/personality", personalityRoutes);
if (reportRoutes) app.use("/api/reports", reportRoutes);
if (typingRoutes) app.use("/api/typing", typingRoutes);
if (voiceRoutes) app.use("/api/voice", voiceRoutes);

// ---------------- 404 HANDLER ----------------
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// ---------------- GLOBAL ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  console.error("🔥 GLOBAL ERROR:", err);

  res.status(500).json({
    message: "Internal server error",
    error: process.env.NODE_ENV === "production" ? undefined : err.message,
  });
});

module.exports = app;