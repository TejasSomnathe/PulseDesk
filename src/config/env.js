// Loads and validates server environment settings.
// Other modules import this configuration instead of reading process.env directly.

require("dotenv").config();

const nodeEnv = process.env.NODE_ENV || "development";
if (nodeEnv === "production" && !process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI must be configured in production");
}
if (nodeEnv === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be configured in production");
}

module.exports = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pulsedesk",
  jwtSecret: process.env.JWT_SECRET || "development-only-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv,
};
