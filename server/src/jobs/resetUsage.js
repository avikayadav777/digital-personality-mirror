const User = require("../models/User");

async function resetUsage() {
  await User.updateMany({}, { dailyUsage: 0 });
  console.log("🔄 Daily usage reset completed");
}

module.exports = resetUsage;