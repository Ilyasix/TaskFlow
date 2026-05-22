require("dotenv").config();
const { sequelize } = require("./models");
const prepareSchema = require("./utils/prepareSchema");
const logger = require("./utils/logger");
const createApp = require("./app");
const { connectCache } = require("./utils/cache");

const app = createApp();
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    await prepareSchema(sequelize);
    await connectCache();
    logger.info("database_connected", {
      database: sequelize.config.database
    });
  } catch (error) {
    logger.error("database_connection_failed", {
      message: error.message
    });
  }

  app.listen(PORT, () => {
    logger.info("server_started", {
      app: "TaskFlow",
      port: PORT
    });
  });
}

startServer();
