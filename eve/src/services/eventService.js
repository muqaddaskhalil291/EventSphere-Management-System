// =====================================================
// Event Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeEvent(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  
  const venue = raw.location?.venue || (typeof raw.location === 'string' ? raw.location : '') || 'Main Convention Center';
  const city = raw.location?.city || 'Global';
  const country = raw.location?.country || 'USA';
  const fullLoc = venue ? `${venue}, ${city}` : `${city}, ${country}`;

  const startDateStr = raw.startDate ? new Date(raw.startDate).toISOString() : new Date().toISOString();
  const endDateStr = raw.endDate ? new Date(raw.endDate).toISOString() : startDateStr;

  return {
    id,
    _id: id,
    title: raw.title || 'Untitled Event',
    slug: raw.slug || '',
    subtitle: raw.shortDescription || raw.description?.substring(0, 100) || '',
    description: raw.shortDescription || raw.description || '',
    fullDescription: raw.description || raw.shortDescription || '',
    category: raw.category || 'Other',
    status: raw.status || 'Draft',
    date: startDateStr,
    startDate: startDateStr,
    endDate: endDateStr,
    location: fullLoc,
    city,
    country,
    venue,
    address: raw.location?.address || '',
    capacity: raw.capacity || 1000,
    attendees: raw.totalRegistrations || raw.capacity || 0,
    exhibitors: 0,
    theme: (raw.tags && raw.tags[0]) || raw.category || 'Innovation',
    registrationOpen: raw.status === 'Published' || raw.status === 'Active',
    highlights: raw.tags || ['Keynote Speakers', 'Exhibition Floor', 'Networking Sessions'],
    time: '09:00 AM - 05:00 PM',
    organizer: raw.organizer || null,
    isPublic: raw.isPublic !== false,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export const eventService = {
  // Public list events
  getAllEvents: async (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.status) query.append('status', params.status);
    if (params.page) query.append('page', params.page);
    if (params.limit) query.append('limit', params.limit);

    const queryString = query.toString();
    const res = await request(`/events${queryString ? `?${queryString}` : ''}`);
    const events = (res.data?.events || []).map(normalizeEvent);
    return {
      events,
      total: res.total || events.length,
      pages: res.pages || 1,
      page: res.page || 1,
    };
  },

  // Get single event by Mongo ID
  getEventById: async (id) => {
    const res = await request(`/events/${id}`);
    return normalizeEvent(res.data?.event);
  },

  // Admin: Create Event
  createEvent: async (eventData) => {
    const res = await request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
    return normalizeEvent(res.data?.event);
  },

  // Admin: Update Event
  updateEvent: async (id, eventData) => {
    const res = await request(`/events/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(eventData),
    });
    return normalizeEvent(res.data?.event);
  },

  // Admin: Delete Event
  deleteEvent: async (id) => {
    return await request(`/events/${id}`, {
      method: 'DELETE',
    });
  },

  // Admin: Event Stats
  getEventStats: async (id) => {
    const res = await request(`/events/${id}/stats`);
    return res.data;
  },
};
