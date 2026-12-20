// Stores incident lifecycle and user notes.
// A partial unique index permits only one open incident per service.

const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  message: { type: String, required: true, maxlength: 1000 },
  createdAt: { type: Date, default: Date.now },
}, { _id: true });

const incidentSchema = new mongoose.Schema({
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  status: { type: String, enum: ["open", "resolved"], default: "open", index: true },
  title: { type: String, required: true, maxlength: 200 },
  startedAt: { type: Date, default: Date.now },
  resolvedAt: Date,
  resolution: { type: String, enum: ["automatic", "manual"], default: undefined },
  notes: [noteSchema],
}, { timestamps: true });

incidentSchema.index(
  { service: 1 },
  { unique: true, partialFilterExpression: { status: "open" } },
);
module.exports = mongoose.model("Incident", incidentSchema);
