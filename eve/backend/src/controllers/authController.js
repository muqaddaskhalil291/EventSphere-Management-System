// =====================================================
// Auth Controller
// =====================================================

const { validationResult } = require('express-validator');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const generateToken = require('../utils/generateToken');
const User = require('../models/User');
const AttendeeProfile = require('../models/AttendeeProfile');
const ExhibitorProfile = require('../models/ExhibitorProfile');
const { ROLES } = require('../constants/roles');

// ── Register ──────────────────────────────────────────
const register = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(errors.array()[0].msg, 400));
  }

  const { name, email, password, role = ROLES.ATTENDEE } = req.body;

  // Only admin can create admin accounts
  if (role === ROLES.ADMIN) {
    return next(new AppError('You cannot register as an admin.', 403));
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return next(new AppError('An account with this email already exists.', 400));
  }

  const user = await User.create({ name, email, password, role });

  // Auto-create role-specific profile
  if (role === ROLES.ATTENDEE) {
    const nameParts = name.trim().split(' ');
    await AttendeeProfile.create({
      user: user._id,
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' ') || '',
    });
  } else if (role === ROLES.EXHIBITOR) {
    // Exhibitor profile requires more info; create a minimal record
    await ExhibitorProfile.create({
      user: user._id,
      companyName: req.body.companyName || `${name}'s Company`,
      email,
      contactPerson: name,
    });
  }

  const token = generateToken(user._id, user.role);

  res.status(201).json({
    status: 'success',
    token,
    data: { user },
  });
});

// ── Login ─────────────────────────────────────────────
const login = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new AppError(errors.array()[0].msg, 400));
  }

  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid email or password.', 401));
  }

  if (!user.isActive) {
    return next(new AppError('Your account has been deactivated. Please contact support.', 403));
  }

  const token = generateToken(user._id, user.role);

  // Remove password from output
  user.password = undefined;

  res.status(200).json({
    status: 'success',
    token,
    data: { user },
  });
});

// ── Get Current User (me) ─────────────────────────────
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    status: 'success',
    data: { user: req.user },
  });
});

// ── Update Password ───────────────────────────────────
const updatePassword = asyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.comparePassword(currentPassword))) {
    return next(new AppError('Current password is incorrect.', 401));
  }

  user.password = newPassword;
  await user.save();

  const token = generateToken(user._id, user.role);

  res.status(200).json({
    status: 'success',
    token,
    message: 'Password updated successfully.',
  });
});

module.exports = { register, login, getMe, updatePassword };
