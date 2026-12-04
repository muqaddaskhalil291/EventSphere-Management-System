// =====================================================
// Session Registration Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeSessionRegistration(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const sessObj = typeof raw.session === 'object' ? raw.session : null;
  const sessionId = sessObj?._id ? String(sessObj._id) : String(raw.session || raw.sessionId || '');

  return {
    id,
    _id: id,
    sessionId,
    session: sessObj ? {
      id: String(sessObj._id || sessObj.id),
      title: sessObj.title,
      speaker: sessObj.speaker,
      room: sessObj.room,
      date: sessObj.date,
      startTime: sessObj.startTime,
      endTime: sessObj.endTime,
      eventTitle: sessObj.event?.title || '',
    } : null,
    registrationDate: raw.createdAt ? new Date(raw.createdAt).toISOString() : new Date().toISOString(),
    raw,
  };
}

export const sessionRegistrationService = {
  registerForSession: async (sessionId) => {
    const res = await request(`/sessions/${sessionId}/register`, {
      method: 'POST',
    });
    return normalizeSessionRegistration(res.data?.registration);
  },

  cancelSessionRegistration: async (sessionId) => {
    const res = await request(`/sessions/${sessionId}/register`, {
      method: 'DELETE',
    });
    return res;
  },

  getMySessionRegistrations: async () => {
    const res = await request('/sessions/my');
    const list = res.data?.registrations || [];
    return list.map(normalizeSessionRegistration);
  },
};
