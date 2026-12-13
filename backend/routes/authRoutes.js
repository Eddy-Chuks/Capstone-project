import express from "express";
import {
  login,
  getMe,
  changePassword,
} from "../controllers/authControllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/change-password", protect, changePassword);
router.get("/me", protect, getMe);

export default router;
