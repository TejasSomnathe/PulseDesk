// Stores individual monitoring checks.
// TTL and service indexes keep history searchable and automatically bounded.

const mongoose = require("mongoose");

const checkSchema = new mongoose.Schema({
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  status: { type: String, enum: ["up", "down"], required: true },
  responseTimeMs: { type: Number, required: true, min: 0 },
  httpStatus: Number,
  errorMessage: { type: String, maxlength: 500 },
  checkedAt: { type: Date, default: Date.now },
}, { timestamps: true });

checkSchema.index({ service: 1, checkedAt: -1 });
checkSchema.index({ checkedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 90 });
module.exports = mongoose.model("Check", checkSchema);
