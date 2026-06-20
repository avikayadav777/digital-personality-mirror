const jwt = require("jsonwebtoken");
const { JWT_ACCESS_SECRET, JWT_REFRESH_SECRET } = require("../config/env");

function signAccessToken(user) {
  return jwt.sign({ sub: user._id, email: user.email, name: user.name }, JWT_ACCESS_SECRET, {
    expiresIn: "1h",
  });
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user._id }, JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

module.exports = { signAccessToken, signRefreshToken };
