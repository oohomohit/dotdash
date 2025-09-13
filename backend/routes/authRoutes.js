import express from "express";
import { registerAdvisor, loginAdvisor } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerAdvisor);
router.post("/login", loginAdvisor);

export default router;
