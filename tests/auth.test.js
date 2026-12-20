// Tests registration, login, and protected account access.
// It verifies authentication behavior against the real Express app.

const request = require("supertest");
const app = require("../app");

test("register, login, and account access", async () => {
  const registration = await request(app).post("/api/auth/register").send({
    name: "Test User", email: "test@example.com", password: "password123",
  });
  expect(registration.status).toBe(201);
  const login = await request(app).post("/api/auth/login").send({
    email: "test@example.com", password: "password123",
  });
  expect(login.status).toBe(200);
  const me = await request(app).get("/api/auth/me")
    .set("Authorization", `Bearer ${login.body.data.token}`);
  expect(me.status).toBe(200);
  expect(me.body.data.user.email).toBe("test@example.com");
});
