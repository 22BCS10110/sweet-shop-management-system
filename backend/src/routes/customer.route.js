import { Router } from "express";
import { createCustomer, getAllCustomers, getCustomerById, updateCustomer, deleteCustomer, registerCustomer, loginCustomer } from "../controllers/customer.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Public routes (no authentication required)
router.post("/register", registerCustomer);
router.post("/login", loginCustomer);

// Protected routes (authentication required)
router.post("/", verifyToken, createCustomer);
router.get("/", verifyToken, getAllCustomers);
router.get("/:id", verifyToken, getCustomerById);
router.put("/:id", verifyToken, updateCustomer);
router.delete("/:id", verifyToken, deleteCustomer);

export default router;

