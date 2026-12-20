// Converts service HTTP requests into service service calls.
// Ownership and HTTP response formatting stay in this controller.

const serviceService = require("../services/serviceService");

async function list(req, res) {
  res.json({ data: await serviceService.list(req.user.id) });
}
async function get(req, res) {
  res.json({ data: await serviceService.get(req.user.id, req.validated.params.id) });
}
async function create(req, res) {
  const service = await serviceService.create(req.user.id, req.validated.body);
  res.status(201).json({ data: service });
}
async function update(req, res) {
  const service = await serviceService.update(req.user.id, req.validated.params.id, req.validated.body);
  res.json({ data: service });
}
async function remove(req, res) {
  await serviceService.remove(req.user.id, req.validated.params.id);
  res.json({ data: { deleted: true } });
}
async function checkNow(req, res) {
  const result = await serviceService.checkNow(req.user.id, req.validated.params.id);
  res.json({ data: result });
}

module.exports = { list, get, create, update, remove, checkNow };
