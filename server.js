// Starts the API process and optional check runner.
// app.js is kept separate so tests can import it without opening a port.

require("./src/config/env");
const app = require("./app");
const env = require("./src/config/env");
const { connectDatabase, disconnectDatabase } = require("./src/config/db");
const { startCheckRunner } = require("./src/jobs/checkRunner");

async function start() {
  await connectDatabase();
  startCheckRunner();
  const server = app.listen(env.port, () => {
  });
  const shutdown = async () => {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

if (require.main === module) start().catch((error) => {
  console.error("Failed to start PulseDesk:", error.message);
  process.exit(1);
});

module.exports = start;
