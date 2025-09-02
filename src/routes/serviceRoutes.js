import express from "express";
import { getServices, createService } from "../controllers/serviceController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getServices);
router.post("/", authMiddleware, roleMiddleware(["admin"]), createService);

export default router;
