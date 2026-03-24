const request = require("supertest");
const app = require("../src/index");

describe("DeployFlow API", () => {
  test("GET / should return 200 with success message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("success");
    expect(res.body.message).toBe("App running");
  });

  test("GET /health should return 200 with OK status", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("OK");
  });
});
