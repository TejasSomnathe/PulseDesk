// Defines service check/stat endpoints and the public status page.
// Auth middleware and ownership checks protect private status data.

const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const asyncHandler = require("../utils/asyncHandler");
const Service = require("../models/Service");
const ApiError = require("../utils/ApiError");
const controller = require("../controllers/statusController");
const { serviceIdSchema } = require("../schemas/serviceSchemas");

const router = express.Router();

async function loadOwnedService(req, res, next) {
  const service = await Service.findOne({ _id: req.params.id, user: req.user.id });
  if (!service) return next(new ApiError(404, "Service not found"));
  req.service = service;
  next();
}

router.get("/public/status/:userId", asyncHandler(controller.publicStatus));
router.get("/services/:id/checks", auth, validate(serviceIdSchema), asyncHandler(loadOwnedService), asyncHandler(controller.checks));
router.get("/services/:id/stats", auth, validate(serviceIdSchema), asyncHandler(loadOwnedService), asyncHandler(controller.stats));

module.exports = router;
