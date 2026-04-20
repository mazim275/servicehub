import { Router } from "express";
import { Register, login } from "../controllers/reqhandler.js";

const router = Router();

router.post("/register", Register);
router.post("/login", login);

export default router;
