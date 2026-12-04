import { request } from './api';

export const feedbackService = {
  async submitFeedback(data) {
    const res = await request('/feedback', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const f = res.data?.feedback;
    return f ? { ...f, id: f._id ? String(f._id) : String(f.id || '') } : null;
  },

  async getMyFeedback() {
    const res = await request('/feedback/me');
    return (res.data?.feedback || []).map(f => ({
      ...f,
      id: f._id ? String(f._id) : String(f.id || ''),
    }));
  },

  async getAllFeedback(page = 1, limit = 20, type = '') {
    const query = new URLSearchParams();
    if (page) query.append('page', page);
    if (limit) query.append('limit', limit);
    if (type) query.append('type', type);

    const qs = query.toString();
    const res = await request(`/feedback${qs ? `?${qs}` : ''}`);
    return {
      feedback: (res.data?.feedback || []).map(f => ({ ...f, id: f._id ? String(f._id) : String(f.id || '') })),
      total: res.total || 0,
    };
  },

  async deleteFeedback(id) {
    return await request(`/feedback/${id}`, {
      method: 'DELETE',
    });
  },
};

export default feedbackService;
