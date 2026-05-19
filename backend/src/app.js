const express = require("express");
const cors = require("cors");
const feedRoutes = require("./routes/feedRoutes");

const app = express();

// Allow the Next.js app to call the API from the browser.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

// Parse incoming JSON bodies from POST requests.
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Backend is running" });
});

app.use("/feed", feedRoutes);

// Centralized error handler keeps controller code cleaner.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Something went wrong",
  });
});

module.exports = app;
