// Executes HTTP checks and records their result.
// It delegates incident state transitions to incidentService.

const axios = require("axios");
const Check = require("../models/Check");
const Service = require("../models/Service");
const Incident = require("../models/Incident");
const incidentService = require("./incidentService");

async function performCheck(service) {
  const started = Date.now();
  let status = "down";
  let httpStatus;
  let errorMessage;

  try {
    const response = await axios({
      url: service.url,
      method: service.method,
      timeout: service.timeoutMs,
      validateStatus: () => true,
      maxRedirects: 5,
    });
    httpStatus = response.status;
    status = response.status === service.expectedStatus ? "up" : "down";
  } catch (error) {
    errorMessage = error.code || error.message;
  }

  const responseTimeMs = Date.now() - started;
  const currentService = await Service.findById(service.id);
  if (!currentService) return null;

  const check = await Check.create({
    service: currentService.id,
    status,
    responseTimeMs,
    httpStatus,
    errorMessage,
  });
  try {
    await incidentService.applyCheckResult(currentService, status);
  } catch (error) {
    if (error.name !== "DocumentNotFoundError") throw error;
    await Promise.all([
      Check.deleteMany({ service: currentService.id }),
      Incident.deleteMany({ service: currentService.id }),
    ]);
    return null;
  }
  return check;
}

module.exports = { performCheck };
