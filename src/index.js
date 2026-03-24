const express = require("express");
const config = require("./config");
const logger = require("./middleware/logger");

const app = express();

app.use(logger);

let requestCount = 0;
app.use((_req, _res, next) => {
  requestCount++;
  next();
});

app.get("/", (_req, res) => {
  res.json({ status: "success", message: "App running" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "OK" });
});

app.get("/metrics", (_req, res) => {
  const memoryUsage = process.memoryUsage();

  res.json({
    uptime: Math.floor(process.uptime()),
    requestCount,
    memory: {
      rss: `${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB`,
      heapUsed: `${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    },
    environment: config.env,
    nodeVersion: process.version,
  });
});

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`🚀 DeployFlow running on http://localhost:${config.port}`);
    console.log(`📊 Environment: ${config.env}`);
  });
}

module.exports = app;
