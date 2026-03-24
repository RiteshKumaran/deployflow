const request = require("supertest");
const app = require("../src/index");

describe("DeployFlow API", () => {
  // ── Test the root route ──
  test("GET / should return 200 with success message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("success");
    expect(res.body.message).toBe("App running");
  });

  // ── Test the health check ──
  test("GET /health should return 200 with OK status", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });

  // ── Test the metrics endpoint ──
  test("GET /metrics should return system metrics", async () => {
    const res = await request(app).get("/metrics");
    expect(res.statusCode).toBe(200);

    // Verify all expected fields exist
    expect(res.body).toHaveProperty("uptime");
    expect(res.body).toHaveProperty("requestCount");
    expect(res.body).toHaveProperty("memory");
    expect(res.body).toHaveProperty("environment");
    expect(res.body).toHaveProperty("nodeVersion");

    // Uptime should be a number (seconds)
    expect(typeof res.body.uptime).toBe("number");
  });
});
