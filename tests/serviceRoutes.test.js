// Tests service creation and updates through the authenticated HTTP routes.
// URL checks and the immediate check are mocked to keep the test deterministic.

jest.mock("../src/utils/urlSafety", () => ({
  assertPublicUrl: jest.fn(async (url) => url),
}));
jest.mock("../src/services/checkerService", () => ({
  performCheck: jest.fn(() => new Promise(() => {})),
}));

const request = require("supertest");
const app = require("../app");

test("creates a service and updates it with preserved route parameters", async () => {
  const registration = await request(app).post("/api/auth/register").send({
    name: "Service Test",
    email: "service-test@example.com",
    password: "password123",
  });
  const token = registration.body.data.token;

  const created = await request(app)
    .post("/api/services")
    .set("Authorization", `Bearer ${token}`)
    .send({ name: "Public site", url: "https://example.com" });

  expect(created.status).toBe(201);
  expect(created.body.data.name).toBe("Public site");

  const updated = await request(app)
    .patch(`/api/services/${created.body.data._id}`)
    .set("Authorization", `Bearer ${token}`)
    .send({ isPaused: true });

  expect(updated.status).toBe(200);
  expect(updated.body.data.isPaused).toBe(true);
});
