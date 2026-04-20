import { Router } from "express";
import {
  createBooking,
  getUserBookings,
  getProviderBookings,
  updateBookingStatus
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = Router();

router.post("/", protect, createBooking);
router.get("/me", protect, getUserBookings);
router.get("/provider/me", protect, authorizeRoles("provider"), getProviderBookings);
router.put("/:id/status", protect, updateBookingStatus);

export default router;
