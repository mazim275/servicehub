import asyncHandler from "express-async-handler";
import Review from "../models/review.js";

export const createReview = asyncHandler(async (req, res) => {
  const { serviceId, providerId, rating, comment } = req.body;
  const review = await Review.create({
    user: req.user._id,
    service: serviceId,
    provider: providerId,
    rating,
    comment
  });
  res.status(201).json({ message: "Review submitted", review });
});

export const getServiceReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ service: req.params.id }).populate("user", "name");
  res.json({ reviews });
});
