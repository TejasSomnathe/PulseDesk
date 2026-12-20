// Builds the Express application and connects middleware and routes.
// server.js owns process startup and database connection.

require("./src/config/env");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");
const healthRoutes = require("./src/routes/healthRoutes");
const authRoutes = require("./src/routes/authRoutes");
const serviceRoutes = require("./src/routes/serviceRoutes");
const statusRoutes = require("./src/routes/statusRoutes");
const incidentRoutes = require("./src/routes/incidentRoutes");
const notFound = require("./src/middleware/notFound");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);
app.use(helmet());
if (process.env.NODE_ENV !== "production") app.use(cors());
app.use(express.json({ limit: "1mb" }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api", statusRoutes);

const clientPath = path.join(__dirname, "client", "dist");
if (process.env.NODE_ENV === "production" && fs.existsSync(clientPath)) {
  app.use(express.static(clientPath));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientPath, "index.html"), (error) => {
      if (error) next(error);
    });
  });
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
