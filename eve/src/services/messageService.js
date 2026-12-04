import { request } from './api';

export const messageService = {
  async getConversations() {
    const res = await request('/messages/conversations');
    return res.data?.conversations || [];
  },

  async getConversation(userId) {
    const res = await request(`/messages/conversation/${userId}`);
    return res.data?.messages || [];
  },

  async sendMessage(recipientId, body, subject = '') {
    const res = await request('/messages', {
      method: 'POST',
      body: JSON.stringify({ recipientId, body, subject }),
    });
    return res.data?.message;
  },

  async getUnreadCount() {
    const res = await request('/messages/unread-count');
    return res.data?.unreadCount || 0;
  },
};

export default messageService;
