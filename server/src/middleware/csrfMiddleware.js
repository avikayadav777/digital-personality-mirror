const crypto = require("crypto");
const { NODE_ENV } = require("../config/env");

function getCsrfCookieOptions() {
  return {
    httpOnly: false,
    secure: NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth",
    maxAge: 60 * 60 * 1000,
  };
}

function issueCsrfToken(req, res) {
  const csrfToken = crypto.randomBytes(24).toString("hex");
  res.cookie("csrfToken", csrfToken, getCsrfCookieOptions());
  return res.json({ csrfToken });
}

function requireCsrf(req, res, next) {
  const cookieToken = req.cookies.csrfToken;
  const headerToken = req.headers["x-csrf-token"];
  if (!cookieToken || !headerToken || cookieToken !== headerToken) {
    return res.status(403).json({ message: "Invalid CSRF token." });
  }
  return next();
}

module.exports = { issueCsrfToken, requireCsrf, getCsrfCookieOptions };
