// =====================================================
// Admin Domain Service
// =====================================================

import { request } from './api';

export const adminService = {
  // GET /api/admin/stats
  getDashboardStats: async () => {
    const res = await request('/admin/stats');
    return res.data;
  },
};
