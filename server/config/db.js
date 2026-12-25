
const mongoose = require("mongoose");
const dns = require("dns");

// Fix DNS resolution for MongoDB Atlas
dns.setServers(["2001:4860:4860::8888"]);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
