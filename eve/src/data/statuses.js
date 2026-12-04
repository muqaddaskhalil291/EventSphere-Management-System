// Standardized status values across EventSphere

export const EVENT_STATUS = {
  DRAFT: 'draft',
  UPCOMING: 'upcoming',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const APPLICATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
};

export const REGISTRATION_STATUS = {
  CONFIRMED: 'confirmed',
  PENDING: 'pending',
  CANCELLED: 'cancelled',
};

export const BOOTH_STATUS = {
  AVAILABLE: 'available',
  RESERVED: 'reserved',
  OCCUPIED: 'occupied',
};

export const NOTIFICATION_STATUS = {
  READ: 'read',
  UNREAD: 'unread',
};

export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  DRAFT: 'draft',
};

export const STAFF_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

/** Normalize legacy Title Case statuses to lowercase */
export function normalizeStatus(status) {
  return status?.toLowerCase?.() || '';
}

/** Display label for UI (e.g. "upcoming" → "Upcoming") */
export function formatStatusLabel(status) {
  const normalized = normalizeStatus(status);
  if (!normalized) return '';
  if (normalized === 'mybooth') return 'My Booth';
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

/** Case-insensitive status comparison */
export function statusEquals(a, b) {
  return normalizeStatus(a) === normalizeStatus(b);
}

export const EVENT_STATUS_OPTIONS = Object.values(EVENT_STATUS);
export const APPLICATION_STATUS_OPTIONS = Object.values(APPLICATION_STATUS);
export const REGISTRATION_STATUS_OPTIONS = Object.values(REGISTRATION_STATUS);
export const BOOTH_STATUS_OPTIONS = Object.values(BOOTH_STATUS);
