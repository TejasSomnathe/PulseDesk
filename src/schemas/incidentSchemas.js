// Defines incident detail, note, list, and resolution validation.
// It keeps incident HTTP input simple and consistent.

const { z } = require("zod");

const idParams = z.object({
  params: z.object({ id: z.string().regex(/^[a-f\d]{24}$/i) }),
});

module.exports = {
  incidentIdSchema: idParams,
  noteSchema: z.object({
    params: idParams.shape.params,
    body: z.object({ message: z.string().min(1).max(1000) }),
  }),
  listSchema: z.object({
    query: z.object({
      status: z.enum(["open", "resolved", "all"]).optional(),
      serviceId: z.string().regex(/^[a-f\d]{24}$/i).optional(),
    }).optional(),
  }),
};
