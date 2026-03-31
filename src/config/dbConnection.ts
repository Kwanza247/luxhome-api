import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectDb = async () => {
  const mongo_string: string =
    process.env.MONGO_URI || "mongodb://localhost:27017/luxhome";
  try {
    const connect = await mongoose.connect(mongo_string);
    console.log(
      "Mongodb connected successfully",
      connect.connection.host,
      connect.connection.name,
    );
  } catch (error) {
    console.error("error connecting to mongodb");
    process.exit(1);
  }
};
