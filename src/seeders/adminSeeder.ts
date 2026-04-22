import dotenv from "dotenv";
dotenv.config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";
import User from "../models/User";

const seedAdmin = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const existingAdmin = await User.findOne({
      email: "mideusman209@gmail.com",
    });

    if (existingAdmin) {
      console.log("👤 Admin already exists. Updating password and role...");
      existingAdmin.password = "Lux##815";
      existingAdmin.role = "admin";
      existingAdmin.isVerified = true;
      await existingAdmin.save();
      console.log("✅ Admin updated successfully!");
      process.exit(0);
    }

    const admin = await User.create({
      username: "LuxCentral",
      email: "mideusman209@gmail.com",
      password: "Lux##815",
      role: "admin",
      isVerified: true,
    });

    console.log("✅ Admin seeded successfully!");
    console.log(`   Email: ${admin.email}`);
    console.log(`   Password: ${admin.password} `);

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedAdmin();
