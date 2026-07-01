// Notification Type Weights
const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

/**
 * Calculate priority score
 * Higher score = Higher Priority
 */
export function calculatePriority(notification) {
  const type =
    notification.Type ||
    notification.type ||
    notification.notificationType;

  const timestamp =
    notification.Timestamp ||
    notification.timestamp ||
    notification.createdAt;

  const weight = weights[type] || 0;

  const time = new Date(timestamp).getTime();

  return weight * 10000000000000 + time;
}

/**
 * Sort notifications by priority (Highest First)
 */
export function sortByPriority(notifications) {
  return notifications.sort(
    (a, b) => calculatePriority(b) - calculatePriority(a)
  );
}

export default calculatePriority;