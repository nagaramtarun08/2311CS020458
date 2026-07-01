import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [type, setType] = useState("");

  const [viewedNotifications, setViewedNotifications] = useState(() => {
    const stored = localStorage.getItem("viewedNotifications");
    return stored ? JSON.parse(stored) : [];
  });

  const loadNotifications = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetchNotifications(page, limit, type);

      const list =
        response.notifications ||
        response.data ||
        response ||
        [];

      const sorted = [...list].sort((a, b) => {
        return (
          new Date(b.Timestamp).getTime() -
          new Date(a.Timestamp).getTime()
        );
      });

      setNotifications(sorted);

      setPriorityNotifications(sorted.slice(0, 10));
    } catch (err) {
      console.error(err);
      setError("Unable to fetch notifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [page, limit, type]);

  useEffect(() => {
    const interval = setInterval(() => {
      loadNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, [page, limit, type]);

  const markAsViewed = (id) => {
    if (viewedNotifications.includes(id)) return;

    const updated = [...viewedNotifications, id];

    setViewedNotifications(updated);

    localStorage.setItem(
      "viewedNotifications",
      JSON.stringify(updated)
    );
  };

  return {
    notifications,
    priorityNotifications,

    loading,
    error,

    page,
    limit,
    type,

    setPage,
    setLimit,
    setType,

    viewedNotifications,
    markAsViewed,

    refreshNotifications: loadNotifications,
  };
}