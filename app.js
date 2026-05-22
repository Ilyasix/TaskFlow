const express = require("express");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const { sequelize } = require("./models");
const swaggerSpec = require("./config/swagger");
const logger = require("./utils/logger");
const requestLogger = require("./middleware/requestLogger");
const performanceMiddleware = require("./middleware/performanceMiddleware");
const {
  helmetMiddleware,
  compressionMiddleware,
  limiter
} = require("./middleware/securityMiddleware");
const { getStatus } = require("./controllers/statusController");
const userRoutes = require("./routes/userRoutes");
const taskGroupRoutes = require("./routes/taskGroupRoutes");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(helmetMiddleware);
  app.use(compressionMiddleware);
  app.use(limiter);
  app.use(requestLogger);
  app.use(performanceMiddleware);
  app.use(express.static(path.join(__dirname, "public")));
  app.use("/uploads", express.static(path.join(__dirname, "uploads")));

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "TaskFlow",
      database: sequelize.config.database,
      timestamp: new Date().toISOString()
    });
  });

  app.use("/api/auth", authRoutes);
  app.get("/api/status", getStatus);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use("/api/uploads", uploadRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/task-groups", taskGroupRoutes);
  app.use("/api/tasks", taskRoutes);

  app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  });

  app.use((error, req, res, next) => {
    logger.error("request_failed", {
      message: error.message,
      stack: error.stack,
      method: req.method,
      url: req.originalUrl
    });

    res.status(500).json({
      message: "Internal server error",
      details: error.message
    });
  });

  return app;
}

module.exports = createApp;
