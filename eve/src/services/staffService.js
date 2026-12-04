import { request } from './api';

export const staffService = {
  async getMyStaff() {
    const res = await request('/exhibitors/me/staff');
    return (res.data?.staff || []).map(s => ({
      ...s,
      id: s._id ? String(s._id) : String(s.id || ''),
    }));
  },

  async createStaff(data) {
    const res = await request('/exhibitors/me/staff', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const s = res.data?.staff;
    return s ? { ...s, id: s._id ? String(s._id) : String(s.id || '') } : null;
  },

  async updateStaff(id, data) {
    const res = await request(`/exhibitors/me/staff/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    const s = res.data?.staff;
    return s ? { ...s, id: s._id ? String(s._id) : String(s.id || '') } : null;
  },

  async deleteStaff(id) {
    return await request(`/exhibitors/me/staff/${id}`, {
      method: 'DELETE',
    });
  },
};

export default staffService;
