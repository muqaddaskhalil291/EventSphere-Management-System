// =====================================================
// Role-Based Authorization Middleware
// =====================================================

const AppError = require('../utils/AppError');

/**
 * authorize(...roles)
 * Returns middleware that allows only the specified roles.
 * Must be used AFTER protect middleware.
 *
 * Usage:  router.get('/admin-only', protect, authorize('admin'), handler)
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Access denied. Required role(s): ${roles.join(', ')}. Your role: ${req.user.role}.`,
          403
        )
      );
    }
    next();
  };
};

module.exports = authorize;
