const mongoose = require("mongoose");

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  // Stop startup early if the environment is incomplete.
  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing in the backend .env file");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully");
}

module.exports = connectDatabase;
