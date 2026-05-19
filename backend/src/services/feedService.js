const Feed = require("../models/Feed");

async function getAllFeeds() {
  // Newest feeds first gives a better dashboard experience.
  return Feed.find().sort({ createdAt: -1 });
}

async function createFeed(feedData) {
  return Feed.create(feedData);
}

module.exports = {
  getAllFeeds,
  createFeed,
};
