// Publishes the server health endpoint.
// app.js mounts this router under /api.

const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ data: { status: "ok", timestamp: new Date().toISOString() } });
});

module.exports = router;
