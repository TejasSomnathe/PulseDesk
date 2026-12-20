// Tests the HTTP checker and threshold state transitions.
// Axios is mocked so tests do not depend on external networks.

jest.mock("axios");
const axios = require("axios");
const mongoose = require("mongoose");
const Service = require("../src/models/Service");
const Incident = require("../src/models/Incident");
const checkerService = require("../src/services/checkerService");

test("opens incident after three failures and resolves after three successes", async () => {
  axios.mockResolvedValue({ status: 503 });
  const service = await Service.create({
    user: new mongoose.Types.ObjectId(),
    name: "Demo", url: "https://example.com", expectedStatus: 200,
  });
  await checkerService.performCheck(service);
  await checkerService.performCheck(service);
  await checkerService.performCheck(service);
  expect(await Incident.countDocuments({ service: service.id, status: "open" })).toBe(1);

  axios.mockResolvedValue({ status: 200 });
  await checkerService.performCheck(service);
  await checkerService.performCheck(service);
  await checkerService.performCheck(service);
  expect(await Incident.countDocuments({ service: service.id, status: "resolved" })).toBe(1);
});
