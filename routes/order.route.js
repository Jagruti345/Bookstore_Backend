import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { placeOrder, getOrderHistory } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/place-order", protectRoute, placeOrder);
router.get("/", protectRoute, getOrderHistory);

export default router;
