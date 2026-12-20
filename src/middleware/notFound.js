// Returns a standardized 404 response for unknown routes.
// app.js installs this after all route modules.

const ApiError = require("../utils/ApiError");

module.exports = (req, res, next) => {
  next(new ApiError(404, "Route not found"));
};
