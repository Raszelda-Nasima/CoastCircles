import { mockNotifications } from '../mocks/notifications';

// Service layer. Each function returns a Promise with the same shape the ASP.NET Core API will return,
// so components never import mock data directly.
const simulatedLatencyMs = 350;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getNotifications() {
  await delay(simulatedLatencyMs);
  return structuredClone(mockNotifications);
}

export async function getUnreadNotificationCount() {
  await delay(simulatedLatencyMs);
  return mockNotifications.filter((notification) => !notification.read).length;
}
