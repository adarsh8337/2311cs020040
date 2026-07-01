import { getTop10Notifications } from "../services/notificationService.js";
import logger from "../utils/logger.js";

/**
 * GET /api/notifications
 * Fetch Top 10 Notifications
 */
export const getNotifications = async (req, res) => {
  try {
    const notifications = await getTop10Notifications();

    await logger(
      "info",
      "controller",
      "Top 10 notifications sent successfully."
    );

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications,
    });
  } catch (error) {
    await logger(
      "error",
      "controller",
      error.response?.data?.message || error.message
    );

    res.status(500).json({
      success: false,
      message: "Unable to fetch notifications.",
      error: error.response?.data || error.message,
    });
  }
};