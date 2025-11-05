import express from "express";
import { getUsers, getProfile } from "../controllers/userController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getUsers);
router.get("/profile", protect, getProfile);

export default router;
