import { Router } from "express";
import {
  createService,
  getAllServices,
  getServiceById,

  updateService,
  deleteService,
  getCategories
} from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = Router();

router.get("/categories", getCategories); // Must be before /:id
router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", protect, authorizeRoles("admin", "provider"), upload.single("image"), createService);
router.put("/:id", protect, authorizeRoles("admin", "provider"), updateService);
router.delete("/:id", protect, authorizeRoles("admin"), deleteService);

export default router;
