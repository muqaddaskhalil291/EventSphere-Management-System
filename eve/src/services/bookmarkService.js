import { request } from './api';

export const bookmarkService = {
  async getMyBookmarks() {
    const res = await request('/attendees/me/bookmarks');
    return res.data?.bookmarks || { sessions: [], exhibitors: [] };
  },

  async toggleSessionBookmark(sessionId) {
    const res = await request(`/attendees/me/bookmarks/sessions/${sessionId}`, {
      method: 'POST',
    });
    return res.data?.bookmarks || { sessions: [], exhibitors: [] };
  },

  async toggleExhibitorFavorite(exhibitorId) {
    const res = await request(`/attendees/me/bookmarks/exhibitors/${exhibitorId}`, {
      method: 'POST',
    });
    return res.data?.bookmarks || { sessions: [], exhibitors: [] };
  },
};

export default bookmarkService;
