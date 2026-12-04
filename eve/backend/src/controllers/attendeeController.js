// =====================================================
// Attendee Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const AttendeeProfile = require('../models/AttendeeProfile');

// ── GET /api/attendees/me ─────────────────────────────
const getMyProfile = asyncHandler(async (req, res, next) => {
  let profile = await AttendeeProfile.findOne({ user: req.user._id }).populate('user', 'name email');
  if (!profile) {
    // Auto-create profile for new attendees
    profile = await AttendeeProfile.create({
      user: req.user._id,
      firstName: req.user.name ? req.user.name.split(' ')[0] : '',
      lastName: req.user.name ? req.user.name.split(' ').slice(1).join(' ') : '',
    });
    await profile.populate('user', 'name email');
  }

  res.status(200).json({
    status: 'success',
    data: { profile },
  });
});

// ── PATCH /api/attendees/me ───────────────────────────
const updateMyProfile = asyncHandler(async (req, res, next) => {
  const allowedFields = [
    'firstName', 'lastName', 'phone', 'organization',
    'jobTitle', 'industry', 'bio', 'interests', 'avatar',
  ];

  const updateData = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updateData[field] = req.body[field];
  });

  const profile = await AttendeeProfile.findOneAndUpdate(
    { user: req.user._id },
    { ...updateData, profileCompleted: true },
    { new: true, runValidators: true }
  ).populate('user', 'name email');

  if (!profile) return next(new AppError('Attendee profile not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { profile },
  });
});

// ── GET /api/attendees (admin only) ──────────────────
const getAllAttendees = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;
  const userFilter = {};

  if (search) {
    userFilter.$or = [
      { 'user.name':  { $regex: search, $options: 'i' } },
      { 'user.email': { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [attendees, total] = await Promise.all([
    AttendeeProfile.find()
      .populate('user', 'name email isActive createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    AttendeeProfile.countDocuments(),
  ]);

  res.status(200).json({
    status: 'success',
    results: attendees.length,
    total,
    data: { attendees },
  });
});

module.exports = { getMyProfile, updateMyProfile, getAllAttendees };
