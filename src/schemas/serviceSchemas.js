// Defines service create, update, and route parameter validation.
// Controllers receive only values validated through this module.

const { z } = require("zod");
const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

const body = z.object({
  name: z.string().min(1).max(100),
  url: z.string().url(),
  method: z.enum(["GET", "POST", "HEAD"]).optional(),
  intervalSeconds: z.number().int().min(30).max(86400).optional(),
  timeoutMs: z.number().int().min(1000).max(60000).optional(),
  expectedStatus: z.number().int().min(100).max(599).optional(),
  isPaused: z.boolean().optional(),
});

module.exports = {
  createServiceSchema: z.object({ body }),
  updateServiceSchema: z.object({
    body: body.partial(),
  }),
  serviceIdSchema: z.object({ params: z.object({ id: objectId }) }),
};
