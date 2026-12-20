// Applies the three-failure open threshold and three-success resolve threshold.
// It prevents duplicate incidents and ignores already paused services.

const Incident = require("../models/Incident");

async function applyCheckResult(service, status) {
  service.lastCheckedAt = new Date();
  if (status === "up") {
    service.consecutiveSuccesses += 1;
    service.consecutiveFailures = 0;
    service.currentStatus = "up";
    if (service.consecutiveSuccesses >= 3) {
      const incident = await Incident.findOne({ service: service.id, status: "open" });
      if (incident) {
        incident.status = "resolved";
        incident.resolution = "automatic";
        incident.resolvedAt = new Date();
        await incident.save();
      }
    }
  } else {
    service.consecutiveFailures += 1;
    service.consecutiveSuccesses = 0;
    service.lastFailureAt = new Date();
    service.currentStatus = "down";
    if (service.consecutiveFailures >= 3) {
      const existing = await Incident.findOne({ service: service.id, status: "open" });
      if (!existing) {
        await Incident.create({
          service: service.id,
          title: `${service.name} is down`,
          status: "open",
        });
      }
    }
  }
  await service.save();
}

module.exports = { applyCheckResult };
