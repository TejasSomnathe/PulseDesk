// Represents an expected HTTP error with a status code and details.
// Controllers and middleware pass it to the central error handler.

class ApiError extends Error {
  constructor(statusCode, message, details = []) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

module.exports = ApiError;
