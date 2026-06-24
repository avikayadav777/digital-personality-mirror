const rateLimitMap = new Map();

function userRateLimit(req, res, next) {
  const userId = req.user?.id;

  if (!userId) return next();

  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = 60;

  if (!rateLimitMap.has(userId)) {
    rateLimitMap.set(userId, []);
  }

  const timestamps = rateLimitMap.get(userId);

  const filtered = timestamps.filter((t) => now - t < windowMs);

  if (filtered.length >= limit) {
    return res.status(429).json({
      message: "Too many requests. Slow down.",
    });
  }

  filtered.push(now);
  rateLimitMap.set(userId, filtered);

  next();
}

module.exports = userRateLimit;