import express from "express";
import { getAdvisors } from "../controllers/advisorController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAdvisors);

export default router;
