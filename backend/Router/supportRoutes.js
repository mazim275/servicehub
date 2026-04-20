import express from "express";
import SupportTicket from "../models/SupportTicket.js";

const router = express.Router();

// Create a new ticket (Provider)
router.post("/create", async (req, res) => {
  try {
    const { providerId, subject, message } = req.body;

    if (!providerId || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTicket = new SupportTicket({
      provider: providerId,
      subject,
      message,
    });

    await newTicket.save();
    res.status(201).json(newTicket);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get all tickets (Admin)
router.get("/all", async (req, res) => {
  try {
    const tickets = await SupportTicket.find()
      .populate("provider", "name email")
      .sort({ createdAt: -1 });

    res.json(tickets);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Resolve ticket (Admin)
router.patch("/:id/resolve", async (req, res) => {
  try {
    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      { status: "resolved" },
      { new: true }
    );

    res.json(ticket);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;