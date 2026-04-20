import { Router } from "express";
import { approveProvider, stats, getAllUsers, getAllProviders, deleteUser, getAllServices, getAllBookings } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = Router();

router.put("/providers/approve/:userId", protect, authorizeRoles("admin"), approveProvider);
router.get("/stats", protect, authorizeRoles("admin"), stats);
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);
router.get("/providers", protect, authorizeRoles("admin"), getAllProviders);
router.get("/services", protect, authorizeRoles("admin"), getAllServices);
router.get("/bookings", protect, authorizeRoles("admin"), getAllBookings);
router.delete("/users/:id", protect, authorizeRoles("admin"), deleteUser);

export default router;
