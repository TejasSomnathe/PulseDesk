// Handles account password hashing and JWT generation.
// Auth controllers call this service and do not contain business logic.

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const env = require("../config/env");
const ApiError = require("../utils/ApiError");

async function register(input) {
  const existing = await User.findOne({ email: input.email.toLowerCase() });
  if (existing) throw new ApiError(409, "Email is already registered");
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({ name: input.name, email: input.email, passwordHash });
  return { user: publicUser(user), token: createToken(user) };
}

async function login(input) {
  const user = await User.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new ApiError(401, "Invalid email or password");
  }
  return { user: publicUser(user), token: createToken(user) };
}

function createToken(user) {
  return jwt.sign({ sub: user.id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    statusPageEnabled: user.statusPageEnabled,
    statusPageTitle: user.statusPageTitle,
  };
}

module.exports = { register, login, publicUser };
