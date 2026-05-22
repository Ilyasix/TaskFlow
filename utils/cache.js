const { createClient } = require("redis");
const logger = require("./logger");

let client;
let connected = false;

async function connectCache() {
  if (process.env.NODE_ENV === "test") {
    return null;
  }

  if (client) {
    return client;
  }

  client = createClient({
    url: process.env.REDIS_URL || "redis://127.0.0.1:6379"
  });

  client.on("error", (error) => {
    connected = false;
    logger.error("redis_error", { message: error.message });
  });

  client.on("ready", () => {
    connected = true;
    logger.info("redis_connected");
  });

  await client.connect();
  return client;
}

function isCacheReady() {
  return Boolean(client && connected);
}

async function getCache(key) {
  if (!isCacheReady()) {
    return null;
  }

  const cachedValue = await client.get(key);
  return cachedValue ? JSON.parse(cachedValue) : null;
}

async function setCache(key, value, ttlSeconds = 60) {
  if (!isCacheReady()) {
    return false;
  }

  await client.set(key, JSON.stringify(value), {
    EX: ttlSeconds
  });
  return true;
}

async function deleteCache(key) {
  if (!isCacheReady()) {
    return false;
  }

  await client.del(key);
  return true;
}

async function disconnectCache() {
  if (client) {
    await client.quit();
    client = null;
    connected = false;
  }
}

module.exports = {
  connectCache,
  getCache,
  setCache,
  deleteCache,
  isCacheReady,
  disconnectCache
};
