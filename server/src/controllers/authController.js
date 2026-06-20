const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/User");
const PasswordResetToken = require("../models/PasswordResetToken");
const { JWT_REFRESH_SECRET, NODE_ENV, CLIENT_APP_URL } = require("../config/env");
const { signAccessToken, signRefreshToken } = require("../utils/tokens");
const { sendPasswordResetEmail } = require("../services/emailService");

function getRefreshCookieOptions() {
  return {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

async function signup(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email and password are required" });
  }

  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "User already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  const refreshToken = signRefreshToken(user);
  res.cookie("refreshToken", refreshToken, getRefreshCookieOptions());
  return res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email },
    accessToken: signAccessToken(user),
  });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });
  const refreshToken = signRefreshToken(user);
  res.cookie("refreshToken", refreshToken, getRefreshCookieOptions());

  return res.json({
    user: { id: user._id, name: user.name, email: user.email },
    accessToken: signAccessToken(user),
  });
}

async function refresh(req, res) {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(400).json({ message: "refreshToken required" });

  try {
    const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    const user = await User.findById(payload.sub);
    if (!user) return res.status(404).json({ message: "User not found" });
    const nextRefreshToken = signRefreshToken(user);
    res.cookie("refreshToken", nextRefreshToken, getRefreshCookieOptions());
    return res.json({
      user: { id: user._id, name: user.name, email: user.email },
      accessToken: signAccessToken(user),
    });
  } catch {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
}

async function me(req, res) {
  const user = await User.findById(req.user.sub).select("_id name email");
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ user: { id: user._id, name: user.name, email: user.email } });
}

async function logout(req, res) {
  const options = getRefreshCookieOptions();
  res.clearCookie("refreshToken", {
    httpOnly: options.httpOnly,
    secure: options.secure,
    sameSite: options.sameSite,
    path: options.path,
  });
  return res.json({ ok: true });
}

async function forgotPassword(req, res) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "email is required" });

  const user = await User.findOne({ email });
  if (!user) return res.json({ ok: true, message: "If the account exists, reset instructions were generated." });

  const rawToken = crypto.randomBytes(24).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  await PasswordResetToken.deleteMany({ userId: user._id, usedAt: null });
  await PasswordResetToken.create({ userId: user._id, tokenHash, expiresAt });
  const resetUrl = `${CLIENT_APP_URL}/reset-password?token=${encodeURIComponent(rawToken)}`;
  await sendPasswordResetEmail({ to: user.email, resetToken: rawToken, expiresAt, resetUrl });

  const response = {
    ok: true,
    message: "If the account exists, reset instructions were generated.",
  };
  if (NODE_ENV !== "production") {
    response.resetToken = rawToken;
    response.expiresAt = expiresAt;
    response.resetUrl = resetUrl;
  }
  return res.json(response);
}

async function resetPassword(req, res) {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) {
    return res.status(400).json({ message: "token and newPassword are required" });
  }
  if (newPassword.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }

  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  const record = await PasswordResetToken.findOne({ tokenHash, usedAt: null, expiresAt: { $gt: new Date() } });
  if (!record) return res.status(400).json({ message: "Invalid or expired token." });

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await User.findByIdAndUpdate(record.userId, { passwordHash });
  record.usedAt = new Date();
  await record.save();

  return res.json({ ok: true, message: "Password reset successful." });
}

module.exports = { signup, login, refresh, me, logout, forgotPassword, resetPassword };
