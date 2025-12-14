import { Router } from "express";
import { createOrder, getAllOrders, getOrderById, updateOrder, cancelOrder, getOrderStats } from "../controllers/order.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", verifyToken, createOrder);
router.get("/", verifyToken, getAllOrders);
router.get("/stats", verifyToken, getOrderStats);
router.get("/:id", verifyToken, getOrderById);
router.put("/:id", verifyToken, updateOrder);
router.post("/:id/cancel", verifyToken, cancelOrder);

export default router;

