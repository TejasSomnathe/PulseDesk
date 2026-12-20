// Validates request bodies and query parameters with Zod schemas.
// It is placed before controllers in each protected or public route.

const ApiError = require("../utils/ApiError");

module.exports = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });
  if (!result.success) {
    const details = result.error.errors.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return next(new ApiError(400, "Validation failed", details));
  }
  req.validated = { ...req.validated, ...result.data };
  next();
};
