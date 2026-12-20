// Opens and closes the Mongoose database connection.
// Server startup and shutdown use this module to manage MongoDB lifecycle.

const mongoose = require("mongoose");
const env = require("./env");

async function connectDatabase() {
  await mongoose.connect(env.mongoUri);
}

async function disconnectDatabase() {
  await mongoose.disconnect();
}

module.exports = { connectDatabase, disconnectDatabase };
