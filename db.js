const mongoose = require("mongoose");

const mongoURL = "mongodb://127.0.0.1:27017/hotels";

mongoose
  .connect(mongoURL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

const db = mongoose.connection;

db.on("connected", () => {
  console.log("connected to MongoDB");
});

db.on("error", (err) => {
  console.log("MongoDB has some problem", err);
});

db.on("disconnected", () => {
  console.log("Disconnected from MongoDB");
});

module.exports = db;

