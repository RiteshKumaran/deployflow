const config = {
  env: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT, 10) || 3000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/deployflow",
  logLevel: process.env.LOG_LEVEL || "debug",
};

module.exports = config;
