// ============================================================
// FSM Pro — useNotifications Hook
// Listens for notification changes and provides unread count
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import NotificationService from '../api/notificationService';

export default function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    const all = await NotificationService.getAll();
    setNotifications(all);
    setUnreadCount(all.filter((n) => !n.read).length);
  }, []);

  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener('fsm-storage-update', handler);
    const interval = setInterval(refresh, 3000); // Poll every 3s
    return () => {
      window.removeEventListener('fsm-storage-update', handler);
      clearInterval(interval);
    };
  }, [refresh]);

  const markRead = async (id) => {
    await NotificationService.markRead(id);
    refresh();
  };

  const markAllRead = async () => {
    await NotificationService.markAllRead();
    refresh();
  };

  return { notifications, unreadCount, markRead, markAllRead, refresh };
}
