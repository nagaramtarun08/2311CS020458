export const compareNotifications = (a, b) => {
  if (a.isRead !== b.isRead) {
    return Number(a.isRead) - Number(b.isRead);
  }

  if (a.priority !== b.priority) {
    return Number(b.priority) - Number(a.priority);
  }

  return new Date(b.createdAt) - new Date(a.createdAt);
};