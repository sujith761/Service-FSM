import firebaseService from './firebaseService';
import { KEYS } from './storage';

const NotificationService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.notifications);
  },

  async getUnread() {
    const all = await this.getAll();
    return all.filter((n) => !n.read);
  },

  async markRead(id) {
    const updated = await firebaseService.updateItem(KEYS.notifications, id, { read: true });
    return updated;
  },

  async markAllRead() {
    const all = await this.getAll();
    const unread = all.filter(n => !n.read);
    await Promise.all(unread.map(n => firebaseService.updateItem(KEYS.notifications, n.id, { read: true })));
    return this.getAll();
  },

  async clear() {
    const all = await this.getAll();
    await Promise.all(all.map(n => firebaseService.deleteItem(KEYS.notifications, n.id)));
  },
};

export default NotificationService;
