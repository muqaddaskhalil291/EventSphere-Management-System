import { request } from './api';

export const notificationService = {
  async getMyNotifications(page = 1, limit = 20, unreadOnly = false) {
    const query = new URLSearchParams();
    if (page) query.append('page', page);
    if (limit) query.append('limit', limit);
    if (unreadOnly) query.append('unreadOnly', 'true');

    const qs = query.toString();
    const res = await request(`/notifications${qs ? `?${qs}` : ''}`);
    return {
      notifications: (res.data?.notifications || []).map(n => ({
        ...n,
        id: n._id ? String(n._id) : String(n.id || ''),
        read: Boolean(n.isRead),
      })),
      total: res.total || 0,
      unreadCount: res.unreadCount || 0,
    };
  },

  async markAsRead(id) {
    const res = await request(`/notifications/${id}/read`, {
      method: 'PATCH',
    });
    return res.data?.notification;
  },

  async markAllAsRead() {
    return await request('/notifications/mark-all-read', {
      method: 'PATCH',
    });
  },

  async deleteNotification(id) {
    return await request(`/notifications/${id}`, {
      method: 'DELETE',
    });
  },
};

export default notificationService;
