import User from "../models/user.js";
import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";

export const protectProvider = asyncHandler(async (req, res, next) => {
  console.log("🟡 providerAuth HIT");

  const authHeader = req.headers.authorization;
  console.log("🟡 Authorization Header:", authHeader);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("No token");
  }

  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("🟡 Decoded JWT:", decoded);

  const provider = await User.findById(decoded.id); // Changed to User
  console.log("🟡 Provider (User) from DB:", provider);

  if (!provider || provider.role !== "provider") {
    res.status(401);
    throw new Error("Provider not found or authorized");
  }

  req.user = provider;
  next();
});
