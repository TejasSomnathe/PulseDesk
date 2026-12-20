// Stores monitored endpoints and their check configuration.
// Service CRUD and the checker use this model.

const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  url: { type: String, required: true, trim: true },
  method: { type: String, enum: ["GET", "POST", "HEAD"], default: "GET" },
  intervalSeconds: { type: Number, default: 60, min: 30, max: 86400 },
  timeoutMs: { type: Number, default: 10000, min: 1000, max: 60000 },
  expectedStatus: { type: Number, default: 200, min: 100, max: 599 },
  isPaused: { type: Boolean, default: false },
  currentStatus: { type: String, enum: ["up", "down", "unknown"], default: "unknown", index: true },
  consecutiveFailures: { type: Number, default: 0 },
  consecutiveSuccesses: { type: Number, default: 0 },
  lastCheckedAt: Date,
  lastFailureAt: Date,
}, { timestamps: true });

serviceSchema.index({ user: 1, createdAt: -1 });
module.exports = mongoose.model("Service", serviceSchema);
