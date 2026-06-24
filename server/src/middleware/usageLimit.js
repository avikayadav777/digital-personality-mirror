const User = require("../models/User");

const LIMITS = {
  free: 10,
  pro: 100,
  elite: 1000,
};

async function usageLimit(req, res, next) {
  const user = await User.findById(req.user.id);

  if (!user) return res.status(401).json({ message: "Unauthorized" });

  const limit = LIMITS[user.plan];

  if (user.dailyUsage >= limit) {
    return res.status(403).json({
      message: "Daily limit reached. Upgrade plan.",
    });
  }

  user.dailyUsage += 1;
  await user.save();

  req.user.plan = user.plan;

  next();
}

module.exports = usageLimit;