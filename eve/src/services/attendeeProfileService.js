import { request } from './api';

export const attendeeProfileService = {
  async getMyProfile() {
    const res = await request('/attendees/me');
    const profile = res.data?.profile;
    if (!profile) return null;
    return {
      ...profile,
      id: profile._id ? String(profile._id) : String(profile.id || ''),
      fullName: profile.user?.name || `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
      email: profile.user?.email || profile.email,
    };
  },

  async updateMyProfile(data) {
    const res = await request('/attendees/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    const profile = res.data?.profile;
    if (!profile) return null;
    return {
      ...profile,
      id: profile._id ? String(profile._id) : String(profile.id || ''),
      fullName: profile.user?.name || `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
      email: profile.user?.email || profile.email,
    };
  },
};

export default attendeeProfileService;
