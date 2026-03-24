const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Root route — confirms the app is running
app.get("/", (_req, res) => {
  res.json({ status: "success", message: "App running" });
});

// Health check — used by Docker, load balancers, and CI pipelines
app.get("/health", (_req, res) => {
  res.json({ status: "OK" });
});

// Only start listening when run directly (not during tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 DeployFlow running on http://localhost:${PORT}`);
  });
}

module.exports = app;
