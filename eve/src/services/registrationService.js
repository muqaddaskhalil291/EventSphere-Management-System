// =====================================================
// Event Registration Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeRegistration(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const eventObj = typeof raw.event === 'object' ? raw.event : null;
  const eventId = eventObj?._id ? String(eventObj._id) : String(raw.event || raw.eventId || '');

  const venue = eventObj?.location?.venue || (typeof eventObj?.location === 'string' ? eventObj.location : '');
  const city = eventObj?.location?.city || '';
  const fullLoc = venue ? (city ? `${venue}, ${city}` : venue) : (raw.eventLocation || 'Main Convention Center');

  return {
    id,
    _id: id,
    eventId,
    eventName: eventObj?.title || raw.eventName || 'Registered Event',
    eventDate: eventObj?.startDate || raw.eventDate || new Date().toISOString(),
    eventLocation: fullLoc,
    registrationDate: raw.createdAt ? new Date(raw.createdAt).toISOString().split('T')[0] : (raw.registrationDate || new Date().toISOString().split('T')[0]),
    registrationCode: raw.ticketNumber || raw.registrationCode || `EVT-${id.substring(0, 6).toUpperCase()}`,
    ticketType: raw.ticketType || 'Standard',
    status: raw.status || 'Confirmed',
    checkedIn: !!raw.checkedIn,
    raw,
  };
}

export const registrationService = {
  registerForEvent: async (eventId, ticketType = 'Standard') => {
    const res = await request(`/events/${eventId}/register`, {
      method: 'POST',
      body: JSON.stringify({ ticketType }),
    });
    return normalizeRegistration(res.data?.registration);
  },

  getMyRegistrations: async () => {
    const res = await request('/registrations/my');
    const list = res.data?.registrations || [];
    return list.map(normalizeRegistration);
  },

  cancelRegistration: async (id) => {
    const res = await request(`/registrations/${id}/cancel`, {
      method: 'PATCH',
    });
    return normalizeRegistration(res.data?.registration);
  },
};
