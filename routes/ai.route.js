import express from "express";
import { getBookInsights } from "../controllers/ai.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/:bookId/insights", protectRoute, getBookInsights);

export default router;
