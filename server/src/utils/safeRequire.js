function safeRequire(path, fallback = null) {
  try {
    return require(path);
  } catch (err) {
    console.warn(`⚠️ Missing module: ${path}`);
    return fallback;
  }
}

module.exports = { safeRequire };