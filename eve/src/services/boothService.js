// =====================================================
// Booth Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeBooth(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const eventId = raw.event?._id ? String(raw.event._id) : String(raw.event || '');
  const exhibitorId = raw.exhibitor?._id ? String(raw.exhibitor._id) : String(raw.exhibitor || '');

  // Normalize status casing: backend uses lowercase ('available', 'reserved', 'occupied', 'cancelled')
  const backendStatus = raw.status ? String(raw.status).toLowerCase() : 'available';
  // UI status formatted capitalized ('Available', 'Reserved', 'Occupied', 'Cancelled')
  const displayStatus = backendStatus.charAt(0).toUpperCase() + backendStatus.slice(1);

  return {
    id,
    _id: id,
    eventId,
    event: raw.event,
    exhibitorId: exhibitorId || null,
    exhibitor: raw.exhibitor,
    exhibitorProfile: raw.exhibitorProfile,
    companyName: raw.exhibitorProfile?.companyName || raw.exhibitor?.name || '',
    boothNumber: raw.boothNumber || 'A-101',
    number: raw.boothNumber || 'A-101',
    zone: raw.zone || 'Zone A',
    status: displayStatus,
    backendStatus,
    size: raw.boothSize || 'Medium',
    type: raw.boothSize || 'Standard',
    boothSize: raw.boothSize || 'Medium',
    price: raw.price || 0,
    products: raw.products || [],
    notes: raw.notes || '',
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export const boothService = {
  // Get booths for an event
  getBoothsByEvent: async (eventId) => {
    const res = await request(`/events/${eventId}/booths`);
    const booths = (res.data?.booths || []).map(normalizeBooth);
    return booths;
  },

  // Admin: Create / Assign booth for an event
  assignBooth: async (eventId, boothData) => {
    const res = await request(`/events/${eventId}/booths`, {
      method: 'POST',
      body: JSON.stringify(boothData),
    });
    return normalizeBooth(res.data?.booth);
  },

  // Admin: Update booth status or details
  updateBooth: async (id, boothData) => {
    // Map display status back to backend status enum if provided
    const payload = { ...boothData };
    if (payload.status) {
      payload.status = String(payload.status).toLowerCase();
    }
    const res = await request(`/exhibitors/booths/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return normalizeBooth(res.data?.booth);
  },
};
