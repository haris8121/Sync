require("dotenv").config();
const http = require("http");
const app = require("./app");
const connectDatabase = require("./config/db");
const { connectRedis } = require("./config/redis");
const { initializeSocket } = require("./socket");

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  await connectRedis();

  const server = http.createServer(app);

  initializeSocket(server);

  server.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
