// Configures Jest for server integration and unit tests.
// Tests use an in-memory MongoDB instance and mocked HTTP checks.

module.exports = {
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],
  coverageDirectory: "coverage",
  collectCoverageFrom: ["src/**/*.js", "app.js"],
};
