// Implements service CRUD, limits, ownership, cascade deletion, and manual checks.
// It never reads Express request or response objects.

const Service = require("../models/Service");
const Check = require("../models/Check");
const Incident = require("../models/Incident");
const ApiError = require("../utils/ApiError");
const { assertPublicUrl } = require("../utils/urlSafety");
const checkerService = require("./checkerService");

async function ownedService(userId, serviceId) {
  const service = await Service.findOne({ _id: serviceId, user: userId });
  if (!service) throw new ApiError(404, "Service not found");
  return service;
}

async function list(userId) {
  return Service.find({ user: userId }).sort({ createdAt: -1 }).lean();
}

async function get(userId, serviceId) {
  return ownedService(userId, serviceId);
}

async function create(userId, input) {
  const count = await Service.countDocuments({ user: userId });
  if (count >= 20) throw new ApiError(400, "A maximum of 20 services is allowed");
  let url;
  try {
    url = await assertPublicUrl(input.url);
  } catch (error) {
    throw new ApiError(400, error.message);
  }
  const service = await Service.create({ ...input, url, user: userId });
  setImmediate(async () => {
    try {
      const currentService = await Service.findById(service.id);
      if (currentService && !currentService.isPaused) {
        await checkerService.performCheck(currentService);
      }
    } catch (error) {
      console.error(`Initial check failed for service ${service.id}:`, error);
    }
  });
  return service;
}

async function update(userId, serviceId, input) {
  const service = await ownedService(userId, serviceId);
  if (input.url) {
    try {
      input.url = await assertPublicUrl(input.url);
    } catch (error) {
      throw new ApiError(400, error.message);
    }
  }
  Object.assign(service, input);
  await service.save();
  return service;
}

async function remove(userId, serviceId) {
  const service = await ownedService(userId, serviceId);
  await Check.deleteMany({ service: service.id });
  await Incident.deleteMany({ service: service.id });
  await service.deleteOne();
}

async function checkNow(userId, serviceId) {
  const service = await ownedService(userId, serviceId);
  return checkerService.performCheck(service);
}

module.exports = { list, get, create, update, remove, checkNow };
