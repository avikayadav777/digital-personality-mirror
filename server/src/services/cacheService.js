const redis = require("../config/redis");

// ---------------- GET CACHE ----------------
async function getCache(key) {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
}

// ---------------- SET CACHE ----------------
async function setCache(key, value, ttl = 120) {
  await redis.set(key, JSON.stringify(value), "EX", ttl);
}

// ---------------- DELETE CACHE ----------------
async function deleteCache(key) {
  await redis.del(key);
}

module.exports = {
  getCache,
  setCache,
  deleteCache,
};