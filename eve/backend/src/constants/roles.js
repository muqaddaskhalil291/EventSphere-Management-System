// =====================================================
// Role Constants
// =====================================================

const ROLES = {
  ADMIN: 'admin',
  EXHIBITOR: 'exhibitor',
  ATTENDEE: 'attendee',
};

const ALL_ROLES = [ROLES.ADMIN, ROLES.EXHIBITOR, ROLES.ATTENDEE];
const PUBLIC_ROLES = [ROLES.EXHIBITOR, ROLES.ATTENDEE];

module.exports = { ROLES, ALL_ROLES, PUBLIC_ROLES };
