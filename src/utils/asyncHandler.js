// Wraps async Express handlers and forwards rejected promises to error middleware.
// Routes use this wrapper so controller exceptions are handled consistently.

module.exports = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
