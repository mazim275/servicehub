import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import Connection from "../connection.js";
import User from "../models/user.js";
import Service from "../models/service.js";

dotenv.config();

const seedData = async () => {
  try {
    await Connection();

    console.log("🌱 Seeding database...");

    await User.deleteMany();
    await Service.deleteMany();

    const adminPassword = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      name: "Admin",
      email: "admin@servicehub.com",
      password: adminPassword,
      role: "admin",
      isApproved: true
    });

    console.log("✅ Admin user created");

    const providerPassword = await bcrypt.hash("provider123", 10);
    const providerUser = await User.create({
      name: "John Provider",
      email: "provider@servicehub.com",
      password: providerPassword,
      role: "provider",
      isApproved: true,
      serviceCategory: "Home Repair"
    });

    console.log("✅ Provider user created");

    const services = [
      {
        title: "Plumbing Service",
        description: "Pipe fixing, leakage repair",
        category: "Home Repair",
        basePrice: 500,
        createdby: providerUser._id
      },
      {
        title: "Electrician Service",
        description: "Wiring, fan installation",
        category: "Home Repair",
        basePrice: 400,
        createdby: providerUser._id
      },
      {
        title: "House Cleaning",
        description: "Full home deep cleaning",
        category: "Cleaning",
        basePrice: 1000,
        createdby: providerUser._id
      },
      {
        title: "AC Repair",
        description: "AC service & maintenance",
        category: "Appliances",
        basePrice: 1200,
        createdby: providerUser._id
      }
    ];

    await Service.insertMany(services);

    console.log("🎉 Database seeding completed");

    await mongoose.connection.close();
    process.exit();

  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();
