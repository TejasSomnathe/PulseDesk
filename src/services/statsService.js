// Calculates uptime and bucketed response-time chart data.
// MongoDB aggregation supplies the chart and summary values.

const Check = require("../models/Check");
const mongoose = require("mongoose");

async function getStats(serviceId, range) {
  const hours = range === "24h" ? 24 : range === "7d" ? 24 * 7 : 24 * 30;
  const since = new Date(Date.now() - hours * 60 * 60 * 1000);
  const bucketHours = range === "24h" ? 1 : 6;
  const [result] = await Check.aggregate([
    { $match: { service: new mongoose.Types.ObjectId(serviceId), checkedAt: { $gte: since } } },
    {
      $facet: {
        summary: [{
          $group: {
            _id: null,
            total: { $sum: 1 },
            up: { $sum: { $cond: [{ $eq: ["$status", "up"] }, 1, 0] } },
            averageResponseTimeMs: { $avg: "$responseTimeMs" },
          },
        }],
        chart: [
          {
            $group: {
              _id: { $dateTrunc: { date: "$checkedAt", unit: "hour", binSize: bucketHours } },
              count: { $sum: 1 },
              up: { $sum: { $cond: [{ $eq: ["$status", "up"] }, 1, 0] } },
              responseTimeMs: { $avg: "$responseTimeMs" },
            },
          },
          { $sort: { _id: 1 } },
          {
            $project: {
              _id: 0,
              time: "$_id",
              uptimePercent: { $multiply: [{ $divide: ["$up", "$count"] }, 100] },
              responseTimeMs: { $round: "$responseTimeMs" },
            },
          },
        ],
      },
    },
  ]);
  const summary = result?.summary[0];
  const totalChecks = summary?.total || 0;
  const chart = (result?.chart || []).map((bucket) => ({
    ...bucket,
    time: bucket.time.toISOString(),
  }));
  return {
    uptimePercent: totalChecks ? Number(((summary.up / totalChecks) * 100).toFixed(2)) : 100,
    averageResponseTimeMs: summary?.averageResponseTimeMs
      ? Math.round(summary.averageResponseTimeMs)
      : 0,
    totalChecks,
    chart,
  };
}

module.exports = { getStats };
