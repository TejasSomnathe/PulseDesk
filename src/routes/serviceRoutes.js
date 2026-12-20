// Defines protected service management endpoints.
// Ownership is enforced inside serviceService.

const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const asyncHandler = require("../utils/asyncHandler");
const controller = require("../controllers/serviceController");
const { createServiceSchema, updateServiceSchema, serviceIdSchema } = require("../schemas/serviceSchemas");

const router = express.Router();
router.use(auth);
router.get("/", asyncHandler(controller.list));
router.post("/", validate(createServiceSchema), asyncHandler(controller.create));
router.get("/:id", validate(serviceIdSchema), asyncHandler(controller.get));
router.patch("/:id", validate(serviceIdSchema), validate(updateServiceSchema), asyncHandler(controller.update));
router.delete("/:id", validate(serviceIdSchema), asyncHandler(controller.remove));
router.post("/:id/check-now", validate(serviceIdSchema), asyncHandler(controller.checkNow));

module.exports = router;
