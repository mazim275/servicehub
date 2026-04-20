import asyncHandler from "express-async-handler";
import Booking from "../models/booking.js";
import User from "../models/user.js";


export const createBooking = asyncHandler(async (req, res) => {
  const { serviceId, date, timeSlot, address, notes, amount, providerId } = req.body;
  console.log("Creating booking for Provider ID:", providerId);

  const booking = await Booking.create({
    user: req.user._id,
    provider: providerId || null, // Explicitly handles null
    service: serviceId,
    date,
    timeSlot,
    address,
    notes,
    amount,
    status: "pending",
    paymentStatus: "pending",
  });


  const io = req.app.get("io");
  // If providerId matches a specific provider, notify them
  if (providerId) {
    io.to(providerId.toString()).emit("new-booking", booking);
  } else {
    // If open booking (admin created service), we might want to notify all providers of that category
    // This requires finding them or broadcasting to a room?
    // For now, let's just create it. Real-time for open bookings is a bonus.
  }

  res.status(201).json({ message: "Booking created", booking });
});


export const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate("service").populate("provider", "name email").sort({ createdAt: -1 });
  console.log("getUserBookings", JSON.stringify(bookings, null, 2));
  res.json({ bookings });
});


export const getProviderBookings = asyncHandler(async (req, res) => {
  // Find bookings where:
  // 1. Provider is strictly assigned to ME
  // 2. OR Provider is NULL (open) AND Service Category matches MY category
  const provider = req.user;

  // We need to fetch bookings with populated service to check category
  // Or use aggregation. Let's do a two-step find for simplicity effectively.
  // Actually, we can fetch all open bookings and filter in memory since we need service details anyway.

  const assigned = { provider: provider._id };
  const open = { provider: null, status: "pending" };

  let bookings = await Booking.find({
    $or: [assigned, open]
  })
    .populate("service") // Contains category
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  // Filter out open bookings that don't match my category
  console.log(`DEBUG: Provider ${provider.name} (${provider.email}) Category: ${provider.serviceCategory}`);

  bookings = bookings.filter(b => {
    if (b.provider && b.provider.toString() === provider._id.toString()) {
      console.log(`DEBUG: Booking ${b._id} matched by ID`);
      return true;
    }
    if (!b.provider) {
      console.log(`DEBUG: Open Booking ${b._id} Category: ${b.service?.category}`);
      if (b.service?.category === provider.serviceCategory) {
        console.log("DEBUG: MATCH!");
        return true;
      }
    }
    return false;
  });

  res.json({ bookings });
});


export const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const booking = await Booking.findById(req.params.id);
  if (!booking) {
    res.status(404);
    throw new Error("Booking not found");
  }

  booking.status = status;

  // If accepting an open booking, assign it to the provider
  if (status === "accepted" && !booking.provider) {
    booking.provider = req.user._id;
  }

  await booking.save();


  const io = req.app.get("io");
  io.to(booking.user.toString()).emit("booking-update", {
    bookingId: booking._id,
    status: booking.status,
  });

  if (status === "completed" && booking.provider) {
    const provider = await User.findById(booking.provider);
    provider.earnings += booking.amount || 0;
    await provider.save();
  }

  res.json({ message: "Booking status updated", booking });
});
