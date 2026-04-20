import { Router } from "express";
import { createReview, getServiceReviews } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", protect, createReview);
router.get("/service/:id", getServiceReviews);

export default router;
