import express from "express";
import {
  providerRegister,
  providerLogin,
  updateProviderProfile,
  getProviderStats,
} from "../controllers/providerController.js";

import { protectProvider } from "../middleware/providerAuth.js";

const router = express.Router();

router.post("/register", providerRegister);
router.post("/login", providerLogin);
router.put("/profile", protectProvider, updateProviderProfile);
router.get("/stats", protectProvider, getProviderStats);

export default router;
