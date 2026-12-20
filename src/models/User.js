// Stores accounts and public status-page preferences.
// Auth middleware and status routes query this model.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  statusPageEnabled: { type: Boolean, default: false },
  statusPageTitle: { type: String, trim: true, maxlength: 100, default: "PulseDesk Status" },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
