process.env.NODE_ENV = "test";

const request = require("supertest");
const createApp = require("../app");

describe("TaskFlow API", () => {
  const app = createApp();

  test("GET /api/health should return 200", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("GET /api/status should return performance payload", async () => {
    const response = await request(app).get("/api/status");

    expect(response.statusCode).toBe(200);
    expect(response.body.app).toBe("TaskFlow");
    expect(response.body.memoryUsage).toBeDefined();
  });

  test("POST /api/auth/login should validate email", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "wrong-format",
        password: "123456"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });
});
