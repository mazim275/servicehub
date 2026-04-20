import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  service: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String },
  address: { type: String },
  notes: { type: String },
  status: { type: String, enum: ["pending", "accepted", "in-progress", "completed", "cancelled"], default: "pending" },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  amount: { type: Number }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
