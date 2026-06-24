require("dotenv").config();

module.exports = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
};