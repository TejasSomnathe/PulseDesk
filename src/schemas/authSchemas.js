// Defines auth and account settings request validation.
// validate middleware applies these schemas before auth controllers.

const { z } = require("zod");

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8).max(128),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1).max(128),
  }),
});

const settingsSchema = z.object({
  body: z.object({
    statusPageEnabled: z.boolean().optional(),
    statusPageTitle: z.string().min(1).max(100).optional(),
  }).refine((value) => Object.keys(value).length > 0, "At least one setting is required"),
});

module.exports = { registerSchema, loginSchema, settingsSchema };
