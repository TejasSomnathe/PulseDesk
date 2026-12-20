// Defines incident list, detail, note, and resolve endpoints.
// All routes require authentication and ownership checks.

const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const asyncHandler = require("../utils/asyncHandler");
const controller = require("../controllers/incidentController");
const schemas = require("../schemas/incidentSchemas");

const router = express.Router();
router.use(auth);
router.get("/", validate(schemas.listSchema), asyncHandler(controller.list));
router.get("/:id", validate(schemas.incidentIdSchema), asyncHandler(controller.detail));
router.post("/:id/notes", validate(schemas.noteSchema), asyncHandler(controller.addNote));
router.post("/:id/resolve", validate(schemas.incidentIdSchema), asyncHandler(controller.resolve));

module.exports = router;
