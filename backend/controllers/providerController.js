import User from "../models/user.js";
import Booking from "../models/booking.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import generateToken from "../utils/generateToken.js";

export const providerRegister = async (req, res) => {
  try {
    const { name, email, password, serviceCategory } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const provider = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "provider",
      serviceCategory,
      isApproved: true, // Auto approve for now or follow business logic
    });

    res.status(201).json({
      provider: {
        id: provider._id,
        name: provider.name,
        email: provider.email,
        role: "provider",
        serviceCategory: provider.serviceCategory,
      },
      token: generateToken(provider._id),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Provider registration failed" });
  }
};

export const providerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const provider = await User.findOne({ email });
    if (!provider || provider.role !== "provider") {
      return res.status(400).json({ message: "Invalid credentials or not a provider" });
    }

    const isMatch = await bcrypt.compare(password, provider.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      provider: {
        id: provider._id,
        name: provider.name,
        email: provider.email,
        role: "provider",
        serviceCategory: provider.serviceCategory,
      },
      token: generateToken(provider._id),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Provider login failed" });
  }
};

export const updateProviderProfile = async (req, res) => {
  try {
    console.log("🟢 CONTROLLER HIT");
    console.log("🟢 req.user:", req.user);

    const providerId = req.user._id;

    const { name, serviceCategory } = req.body;
    console.log("🟢 Body:", { name, serviceCategory });

    const provider = await User.findByIdAndUpdate(
      providerId,
      { name, serviceCategory },
      { new: true }
    );

    console.log("🟢 Updated Provider:", provider);

    res.json({
      provider: {
        id: provider._id,
        name: provider.name,
        email: provider.email,
        role: "provider",
        serviceCategory: provider.serviceCategory,
      },
    });
  } catch (error) {
    console.error("🔴 PROFILE UPDATE ERROR:", error);
    res.status(500).json({ message: "Profile update failed" });
  }
};

export const getProviderStats = async (req, res) => {
  try {
    const providerId = req.user._id;
    const provider = await User.findById(providerId);

    const completedBookings = await Booking.countDocuments({
      provider: providerId,
      status: "completed",
    });

    const pendingBookings = await Booking.countDocuments({
      provider: providerId,
      status: "pending",
    });

    const recentTransactions = await Booking.find({
      provider: providerId,
      status: "completed",
    })
      .sort({ updatedAt: -1 })
      .limit(5)
      .populate("service", "title")
      .populate("user", "name");

    res.json({
      earnings: provider.earnings,
      completedBookings,
      pendingBookings,
      recentTransactions,
    });
  } catch (error) {
    console.error("Stats Error:", error);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};
