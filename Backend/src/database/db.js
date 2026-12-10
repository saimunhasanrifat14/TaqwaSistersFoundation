const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const dbName = process.env.DB_NAME;

    if (!mongoUri) {
      throw new Error("MONGODB_URI is missing from .env");
    }

    if (!dbName) {
      throw new Error("DB_NAME is missing from .env");
    }

    const [uriWithoutQuery, query = ""] = mongoUri.split("?");
    const normalizedUri = uriWithoutQuery.replace(/\/+$/, "");
    const connectionUri = `${normalizedUri}/${encodeURIComponent(dbName)}${
      query ? `?${query}` : ""
    }`;

    const connectionInstance = await mongoose.connect(connectionUri);

    console.log(
      `MongoDB connected: ${connectionInstance.connection.host}/${connectionInstance.connection.name}`
    );

    return connectionInstance;
  } catch (error) {
    console.error("MongoDB connection FAILED:", error.message);
    throw error;
  }
};

module.exports = { connectDB };