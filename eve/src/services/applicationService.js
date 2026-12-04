// =====================================================
// Exhibitor Application Domain Service & Normalization Layer
// =====================================================

import { request } from './api';

export function normalizeApplication(raw) {
  if (!raw) return null;
  const id = raw._id ? String(raw._id) : String(raw.id || '');
  const eventObj = typeof raw.event === 'object' ? raw.event : null;
  const eventId = eventObj?._id ? String(eventObj._id) : String(raw.event || raw.appliedEventId || '');

  return {
    id,
    _id: id,
    appliedEventId: eventId,
    eventId,
    eventName: eventObj?.title || raw.eventName || 'Event',
    eventDate: eventObj?.startDate || raw.eventDate || '',
    companyName: raw.companyName || '',
    contactPerson: raw.contactPerson || '',
    email: raw.email || '',
    phone: raw.phone || '',
    category: raw.category || 'Technology',
    requestedBoothType: raw.requestedBoothType || 'Standard',
    productsDescription: raw.productsDescription || raw.description || '',
    specialRequirements: raw.specialRequirements || raw.notes || '',
    status: raw.status || 'Pending',
    assignedBooth: raw.boothNumber || raw.assignedBooth || null,
    boothNumber: raw.boothNumber || raw.assignedBooth || null,
    applicationDate: raw.applicationDate ? new Date(raw.applicationDate).toISOString().split('T')[0] : (raw.createdAt ? new Date(raw.createdAt).toISOString().split('T')[0] : ''),
    rejectionReason: raw.rejectionReason || null,
    raw,
  };
}

export const applicationService = {
  submitApplication: async (eventId, appData = {}) => {
    const res = await request(`/events/${eventId}/apply`, {
      method: 'POST',
      body: JSON.stringify(appData),
    });
    return normalizeApplication(res.data?.application);
  },

  getMyApplications: async () => {
    const res = await request('/applications/me');
    const list = res.data?.applications || [];
    return list.map(normalizeApplication);
  },

  getApplicationById: async (id) => {
    const res = await request(`/applications/${id}`);
    return normalizeApplication(res.data?.application);
  },

  withdrawApplication: async (id) => {
    const res = await request(`/applications/${id}/withdraw`, {
      method: 'PATCH',
    });
    return normalizeApplication(res.data?.application);
  },

  getAllApplications: async (params = {}) => {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'All') query.append('status', params.status);
    if (params.eventId) query.append('eventId', params.eventId);
    const queryString = query.toString();

    const res = await request(`/applications${queryString ? `?${queryString}` : ''}`);
    const list = res.data?.applications || [];
    return list.map(normalizeApplication);
  },

  updateApplicationStatus: async (id, status, boothNumber = null, rejectionReason = null) => {
    const res = await request(`/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, boothNumber, rejectionReason }),
    });
    return normalizeApplication(res.data?.application);
  },
};
