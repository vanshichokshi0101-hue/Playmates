const mongoose = require("mongoose");

// Disable buffering commands when MongoDB is disconnected
mongoose.set("bufferCommands", false);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/playmates_db");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn("Server starting in offline/fallback mode. Ensure MongoDB is running at MONGO_URI.");
  }
};

module.exports = connectDB;
