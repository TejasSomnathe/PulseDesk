// Handles private and public status views.
// Public responses deliberately omit URLs, owner identities, and internal ids.

const Service = require("../models/Service");
const Check = require("../models/Check");
const Incident = require("../models/Incident");
const User = require("../models/User");
const statsService = require("../services/statsService");
const ApiError = require("../utils/ApiError");

async function checks(req, res) {
  const items = await Check.find({ service: req.service.id }).sort({ checkedAt: -1 }).limit(100).lean();
  res.json({ data: items });
}

async function stats(req, res) {
  const range = ["24h", "7d", "30d"].includes(req.query.range) ? req.query.range : "24h";
  res.json({ data: await statsService.getStats(req.service.id, range) });
}

async function publicStatus(req, res) {
  const user = await User.findById(req.params.userId);
  if (!user || !user.statusPageEnabled) throw new ApiError(404, "Status page not found");
  const services = await Service.find({ user: user.id }).select("name currentStatus lastCheckedAt").lean();
  const ids = services.map((service) => service._id);
  const incidents = await Incident.find({ service: { $in: ids }, status: "open" })
    .select("title startedAt status").lean();
  res.json({
    data: {
      title: user.statusPageTitle,
      services: services.map((service) => ({
        name: service.name,
        status: service.currentStatus,
        lastCheckedAt: service.lastCheckedAt,
      })),
      incidents: incidents.map((incident) => ({
        title: incident.title,
        startedAt: incident.startedAt,
        status: incident.status,
      })),
    },
  });
}

module.exports = { checks, stats, publicStatus };
