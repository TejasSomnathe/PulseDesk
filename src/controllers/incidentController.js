// Handles incident listing, timeline, notes, and manual resolution.
// Incident state changes are persisted directly through the owned models.

const Incident = require("../models/Incident");
const Service = require("../models/Service");
const ApiError = require("../utils/ApiError");

async function ownedIncident(userId, id) {
  const incident = await Incident.findById(id).populate("service");
  if (!incident || String(incident.service.user) !== String(userId)) {
    throw new ApiError(404, "Incident not found");
  }
  return incident;
}

async function list(req, res) {
  const services = await Service.find({ user: req.user.id }).select("_id").lean();
  const ids = services.map((service) => service._id);
  const filter = { service: { $in: ids } };
  if (req.validated?.query?.status && req.validated.query.status !== "all") filter.status = req.validated.query.status;
  if (req.validated?.query?.serviceId) filter.service = req.validated.query.serviceId;
  const incidents = await Incident.find(filter).populate("service", "name").sort({ startedAt: -1 }).lean();
  res.json({ data: incidents });
}

async function detail(req, res) {
  res.json({ data: await ownedIncident(req.user.id, req.validated.params.id) });
}

async function addNote(req, res) {
  const incident = await ownedIncident(req.user.id, req.validated.params.id);
  incident.notes.push({ message: req.validated.body.message });
  await incident.save();
  res.status(201).json({ data: incident });
}

async function resolve(req, res) {
  const incident = await ownedIncident(req.user.id, req.validated.params.id);
  if (incident.status === "resolved") throw new ApiError(400, "Incident is already resolved");
  incident.status = "resolved";
  incident.resolution = "manual";
  incident.resolvedAt = new Date();
  await incident.save();
  res.json({ data: incident });
}

module.exports = { list, detail, addNote, resolve };
