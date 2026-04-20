import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import User from "../models/user.js";

export const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  let token;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, no token");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      console.log("❌ Protect Middleware: User not found for ID:", decoded.id);
      res.status(401);
      throw new Error("Not authorized, user not found");
    }
    next();
  } catch (error) {
    console.log("❌ Protect Middleware Error:", error.message);
    res.status(401);
    throw new Error("Not authorized, token failed");
  }
});
