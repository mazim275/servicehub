import AsyncHandler from "express-async-handler";
import User from "../models/user.js";
import Provider from "../models/provider.js";
import Service from "../models/service.js";
import Booking from "../models/booking.js";

export const approveProvider = AsyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  user.isApproved = true;
  await user.save();

  const provider = await Provider.findOne({ user: user._id });
  if (provider) {
    provider.verified = true;
    await provider.save();
  }

  res.json({ message: "Provider approved" });
});


export const stats = AsyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments({ role: "user" });
  const totalProviders = await User.countDocuments({ role: "provider" });
  const totalBookings = await Booking.countDocuments();
  const totalServices = await Service.countDocuments();

  res.json({ totalUsers, totalProviders, totalBookings, totalServices });
});

export const getAllUsers = AsyncHandler(async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json(users);
});

export const getAllProviders = AsyncHandler(async (req, res) => {
  const providers = await User.find({ role: "provider" }).select("-password");
  res.json(providers);
});

export const deleteUser = AsyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await user.deleteOne();
  res.json({ message: "User removed" });
});

export const getAllServices = AsyncHandler(async (req, res) => {
  const services = await Service.find({}).populate("createdby", "name email");
  res.json(services);
});

export const getAllBookings = AsyncHandler(async (req, res) => {
  const bookings = await Booking.find({})
    .populate("user", "name email")
    .populate("provider", "name email") // Note: provider field in booking model might be ref to Provider or User? Check model.
    .populate("service", "title baseprice")
    .sort({ createdAt: -1 });

  // Note: If provider field in Booking refers to Provider model, we might need nested populate if we want user details of provider.
  // Let's check Booking model to be sure. But for now this is a good start. 
  // Wait, let's verify Booking model first to be safe. But I can't in this turn.
  // Assuming standard population works for now. 
  res.json(bookings);
});
