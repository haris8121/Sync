const { createClient } = require("redis");

let redisClient;
let redisEnabled = false;

async function connectRedis() {
  const redisUrl = process.env.REDIS_URL;

  if (!redisUrl) {
    console.warn("REDIS_URL is missing, so Redis cache is disabled");
    return null;
  }

  redisClient = createClient({
    url: redisUrl,
    socket: {
      connectTimeout: 2000,
      reconnectStrategy: false,
    },
  });

  redisClient.on("error", (error) => {
    console.error("Redis error:", error);
  });

  try {
    await redisClient.connect();
    redisEnabled = true;
    console.log("Redis connected successfully");
    return redisClient;
  } catch (error) {
    redisEnabled = false;
    redisClient = null;
    console.warn("Redis connection failed, so caching is disabled for now");
    console.warn(error.message);
    return null;
  }
}

function getRedisClient() {
  return redisClient;
}

module.exports = {
  connectRedis,
  getRedisClient,
  isRedisEnabled: () => redisEnabled,
};
