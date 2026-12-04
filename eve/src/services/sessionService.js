// =====================================================
// Session Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeSession(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const eventId = raw.event?._id ? String(raw.event._id) : String(raw.event || '');

  return {
    id,
    _id: id,
    event: raw.event,
    eventId,
    title: raw.title || 'Untitled Session',
    description: raw.description || '',
    type: raw.type || 'Other',
    topic: raw.topic || '',
    speaker: raw.speaker || '',
    speakerBio: raw.speakerBio || '',
    date: raw.date ? new Date(raw.date).toISOString().split('T')[0] : '',
    time: raw.startTime && raw.endTime ? `${raw.startTime} - ${raw.endTime}` : (raw.startTime || '10:00 AM'),
    startTime: raw.startTime || '10:00 AM',
    endTime: raw.endTime || '11:00 AM',
    location: raw.location || 'Hall A',
    room: raw.location || 'Hall A',
    capacity: raw.capacity || 100,
    totalRegistrations: raw.totalRegistrations || 0,
    status: raw.status || 'Scheduled',
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export const sessionService = {
  // Get sessions for a specific event
  getSessionsByEvent: async (eventId) => {
    const res = await request(`/events/${eventId}/sessions`);
    const sessions = (res.data?.sessions || []).map(normalizeSession);
    return sessions;
  },

  // Get single session
  getSessionById: async (id) => {
    const res = await request(`/sessions/${id}`);
    return normalizeSession(res.data?.session);
  },

  // Admin: Create session for event
  createSession: async (eventId, sessionData) => {
    const res = await request(`/events/${eventId}/sessions`, {
      method: 'POST',
      body: JSON.stringify(sessionData),
    });
    return normalizeSession(res.data?.session);
  },

  // Admin: Update session
  updateSession: async (id, sessionData) => {
    const res = await request(`/sessions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(sessionData),
    });
    return normalizeSession(res.data?.session);
  },

  // Admin: Delete session
  deleteSession: async (id) => {
    return await request(`/sessions/${id}`, {
      method: 'DELETE',
    });
  },
};
