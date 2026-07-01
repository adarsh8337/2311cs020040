import axios from "axios";
import config from "../config/config.js";
import logger from "../utils/logger.js";
import MinHeap from "../utils/heap.js";
import { calculatePriority } from "../utils/priority.js";

/**
 * Fetch notifications from API
 */
export async function fetchNotifications() {
  try {
    const response = await axios.get(config.NOTIFICATION_API, {
      headers: {
        Authorization: `Bearer ${config.ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    await logger(
      "info",
      "service",
      "Notifications fetched successfully."
    );

    // API may return either:
    // { notifications: [...] }
    // or directly [...]
    return response.data.notifications || response.data;
  } catch (error) {
    await logger(
      "error",
      "service",
      error.response?.data?.message || error.message
    );

    throw error;
  }
}

/**
 * Return Top 10 Notifications
 */
export async function getTop10Notifications() {
  try {
    const notifications = await fetchNotifications();

    const heap = new MinHeap();

    for (const notification of notifications) {

      // Skip read notifications if present
      if (notification.isRead === true) continue;

      notification.priority = calculatePriority(notification);

      if (heap.size() < 10) {
        heap.insert(notification);
      } else if (
        notification.priority > heap.peek().priority
      ) {
        heap.removeMin();
        heap.insert(notification);
      }
    }

    const topNotifications = heap
      .getHeap()
      .sort((a, b) => b.priority - a.priority);

    await logger(
      "info",
      "service",
      "Top 10 notifications calculated successfully."
    );

    return topNotifications;
  } catch (error) {
    await logger(
      "error",
      "service",
      "Failed to calculate Top 10 notifications."
    );

    throw error;
  }
}