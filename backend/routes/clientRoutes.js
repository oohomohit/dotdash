import express from "express";
import { addClient, getClients, updateClient, deleteClient, searchFilterSortClients, getInsights } from "../controllers/clientController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addClient);
router.get("/", protect, getClients);
router.put("/:id", protect, updateClient);
router.delete("/:id", protect, deleteClient);
router.post("/search", protect, searchFilterSortClients);
router.get("/insights", protect, getInsights);

export default router;
