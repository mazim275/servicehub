import express from "express";
import authRoutes from "./Router/authRoutes.js";
import serviceRoutes from "./Router/serviceRoutes.js";
import providerRoutes from "./Router/providerRoutes.js";
import bookingRoutes from "./Router/bookingRoutes.js";
import adminRoutes from "./Router/adminRoutes.js";
import reviewRoutes from "./Router/reviewRoutes.js";
import supportRoutes from "./Router/supportRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/services", serviceRoutes);
router.use("/provider", providerRoutes);
router.use("/booking", bookingRoutes);
router.use("/admin", adminRoutes);
router.use("/review", reviewRoutes);
router.use("/support", supportRoutes);


export default router;









