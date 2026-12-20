// Handles HTTP requests for register, login, account, and settings.
// Business logic delegates to authService.

const authService = require("../services/authService");
const User = require("../models/User");

async function register(req, res) {
  const result = await authService.register(req.validated.body);
  res.status(201).json({ data: result });
}

async function login(req, res) {
  const result = await authService.login(req.validated.body);
  res.json({ data: result });
}

async function me(req, res) {
  res.json({ data: { user: authService.publicUser(req.user) } });
}

async function updateMe(req, res) {
  Object.assign(req.user, req.validated.body);
  await req.user.save();
  res.json({ data: { user: authService.publicUser(req.user) } });
}

module.exports = { register, login, me, updateMe };
