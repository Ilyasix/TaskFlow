const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const compression = require("compression");

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many requests, please try again later"
  }
});

module.exports = {
  helmetMiddleware: helmet(),
  compressionMiddleware: compression(),
  limiter
};
