// Defines account and authentication endpoints.
// Zod validation, rate limiting, and auth middleware run before controllers.

const express = require("express");
const rateLimit = require("express-rate-limit");
const validate = require("../middleware/validate");
const auth = require("../middleware/auth");
const controller = require("../controllers/authController");
const asyncHandler = require("../utils/asyncHandler");
const { registerSchema, loginSchema, settingsSchema } = require("../schemas/authSchemas");

const router = express.Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: "draft-7" });

router.post("/register", limiter, validate(registerSchema), asyncHandler(controller.register));
router.post("/login", limiter, validate(loginSchema), asyncHandler(controller.login));
router.get("/me", auth, asyncHandler(controller.me));
router.patch("/me", auth, validate(settingsSchema), asyncHandler(controller.updateMe));

module.exports = router;
