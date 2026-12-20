// Converts application and validation errors into the standard API response.
// It is the final error middleware used by app.js.

const ApiError = require("../utils/ApiError");

module.exports = (error, req, res, next) => {
  const statusCode = error instanceof ApiError ? error.statusCode : 500;
  const message = error instanceof ApiError ? error.message : "Internal server error";
  const details = error instanceof ApiError ? error.details : [];
  res.status(statusCode).json({ error: { message, details } });
};
