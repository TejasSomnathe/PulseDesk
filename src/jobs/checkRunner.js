// Runs due checks on an overlap-safe cron schedule.
// server.js starts this runner after database startup.

const cron = require("node-cron");
const Service = require("../models/Service");
const checkerService = require("../services/checkerService");

let running = false;

async function runDueChecks() {
  if (running) return;
  running = true;
  try {
    const cutoff = new Date();
    const services = await Service.find({ isPaused: false }).sort({ lastCheckedAt: 1 }).limit(100);
    const due = services.filter((service) => {
      const last = service.lastCheckedAt ? service.lastCheckedAt.getTime() : 0;
      return cutoff.getTime() - last >= service.intervalSeconds * 1000;
    }).slice(0, 10);
    for (const service of due) await checkerService.performCheck(service);
  } finally {
    running = false;
  }
}

function startCheckRunner() {
  cron.schedule("* * * * *", runDueChecks);
}

module.exports = { startCheckRunner, runDueChecks };
