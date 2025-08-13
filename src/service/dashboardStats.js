const traveler = require("../model/client");
const allTraveler = require("../model/introducer");
const Visitor = require("../model/visitor.model");
const Notification = require("../model/Notification.model");

async function getDashboardStats() {
  const tripCount = await traveler.countDocuments();

  const travelersCountData = await traveler.aggregate([
    { $project: { count: { $size: "$subscriptions" } } },
    { $group: { _id: null, total: { $sum: "$count" } } }
  ]);
  const travelersCount = travelersCountData.length > 0 ? travelersCountData[0].total : 0;

  const distinctDirections = await traveler.distinct("subscriptions.direction");
  const directionCount = distinctDirections.filter(d => d != null && d !== "").length;

  const introducersCount = await allTraveler.countDocuments();
  const uniqueVisitorsCount = await Visitor.countDocuments();
  const totalMessages = await Notification.countDocuments();

  return {
    trips: tripCount,
    travelers: travelersCount,
    directions: directionCount,
    introducers: introducersCount,
    uniqueVisitors: uniqueVisitorsCount,
    totalMessages:totalMessages
  };
}

module.exports = { getDashboardStats };