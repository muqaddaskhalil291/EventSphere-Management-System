// =====================================================
// Exhibitor Profile Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeExhibitorProfile(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const userObj = typeof raw.user === 'object' ? raw.user : null;

  return {
    id,
    _id: id,
    userId: userObj?._id ? String(userObj._id) : String(raw.user || ''),
    companyName: raw.companyName || userObj?.name || 'Exhibitor Company',
    companyLogo: raw.companyLogo || null,
    companyDescription: raw.companyDescription || '',
    description: raw.companyDescription || '',
    industry: raw.industry || 'Technology',
    category: raw.industry || 'Technology',
    website: raw.website || '',
    phone: raw.phone || '',
    email: raw.email || userObj?.email || '',
    address: raw.address || '',
    city: raw.city || '',
    country: raw.country || '',
    contactPerson: raw.contactPerson || userObj?.name || '',
    profileCompleted: !!raw.profileCompleted,
    raw,
  };
}

export const exhibitorService = {
  getMyProfile: async () => {
    const res = await request('/exhibitors/me');
    return normalizeExhibitorProfile(res.data?.profile);
  },

  updateMyProfile: async (profileData) => {
    const res = await request('/exhibitors/me', {
      method: 'PATCH',
      body: JSON.stringify(profileData),
    });
    return normalizeExhibitorProfile(res.data?.profile);
  },

  getAllExhibitors: async (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.page) query.append('page', params.page);
    if (params.limit) query.append('limit', params.limit);
    const queryString = query.toString();

    const res = await request(`/exhibitors${queryString ? `?${queryString}` : ''}`);
    const list = res.data?.exhibitors || [];
    return list.map(normalizeExhibitorProfile);
  },

  getExhibitorById: async (id) => {
    const res = await request(`/exhibitors/${id}`);
    return normalizeExhibitorProfile(res.data?.exhibitor);
  },

  getMyBooths: async () => {
    const res = await request('/exhibitors/me/booths');
    return res.data?.booths || [];
  },
};
