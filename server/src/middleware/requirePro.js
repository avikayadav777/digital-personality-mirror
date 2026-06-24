function requirePro(req, res, next) {
  if (req.user.plan === "free") {
    return res.status(403).json({
      message: "Upgrade to Pro to access this feature",
    });
  }
  next();
}

module.exports = { requirePro };