import express from "express";
import { createOrder, myOrders, pendingOrders, acceptOrder, updateStatus } from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware(["customer"]), createOrder);
router.get("/my", authMiddleware, roleMiddleware(["customer"]), myOrders);
router.get("/pending", authMiddleware, roleMiddleware(["worker"]), pendingOrders);
router.patch("/:id/accept", authMiddleware, roleMiddleware(["worker"]), acceptOrder);
router.patch("/:id/status", authMiddleware, roleMiddleware(["worker"]), updateStatus);

export default router;
