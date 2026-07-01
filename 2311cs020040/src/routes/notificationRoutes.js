import express from "express";
import { getNotifications } from "../controllers/notificationController.js";

const router = express.Router();

/**
 * GET /api/notifications
 * Returns Top 10 Priority Notifications
 */
router.get("/", getNotifications);

export default router;