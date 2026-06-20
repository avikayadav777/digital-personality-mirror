const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const { CLIENT_ORIGIN } = require("./config/env");
const authRoutes = require("./routes/authRoutes");
const journalRoutes = require("./routes/journalRoutes");
const typingRoutes = require("./routes/typingRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const voiceRoutes = require("./routes/voiceRoutes");
const reportRoutes = require("./routes/reportRoutes");
const personalityRoutes = require("./routes/personalityRoutes");

const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/typing", typingRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/voice", voiceRoutes);
app.use("/api/intelligence", reportRoutes);
app.use("/api/personality", personalityRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
