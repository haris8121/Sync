const { FEED_CACHE_KEY } = require("../constants/cacheKeys");
const { getRedisClient, isRedisEnabled } = require("../config/redis");
const { getAllFeeds, createFeed } = require("../services/feedService");
const { getIo } = require("../socket");

async function getFeeds(req, res, next) {
  try {
    const redisClient = getRedisClient();
    const canUseRedis = isRedisEnabled() && redisClient;

    if (canUseRedis) {
      const cachedFeeds = await redisClient.get(FEED_CACHE_KEY);

      if (cachedFeeds) {
        return res.json({
          success: true,
          source: "redis-cache",
          data: JSON.parse(cachedFeeds),
        });
      }
    }

    const feeds = await getAllFeeds();

    if (canUseRedis) {
      // Cache the full response for faster repeated reads.
      await redisClient.set(FEED_CACHE_KEY, JSON.stringify(feeds), {
        EX: 60,
      });
    }

    res.json({
      success: true,
      source: canUseRedis ? "mongodb" : "mongodb-no-redis",
      data: feeds,
    });
  } catch (error) {
    next(error);
  }
}

async function addFeed(req, res, next) {
  try {
    const { title, coachName, message } = req.body;

    if (!title || !coachName || !message) {
      return res.status(400).json({
        success: false,
        message: "title, coachName, and message are required",
      });
    }

    const newFeed = await createFeed({ title, coachName, message });

    const redisClient = getRedisClient();
    const canUseRedis = isRedisEnabled() && redisClient;

    if (canUseRedis) {
      // Clear the list cache so the next GET returns fresh MongoDB data.
      await redisClient.del(FEED_CACHE_KEY);
    }

    // Notify all connected clients immediately after saving.
    getIo().emit("feed:created", newFeed);

    res.status(201).json({
      success: true,
      message: "Feed created successfully",
      data: newFeed,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getFeeds,
  addFeed,
};
