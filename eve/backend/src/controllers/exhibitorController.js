// =====================================================
// Exhibitor Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const ExhibitorProfile = require('../models/ExhibitorProfile');
const ExhibitorBooth = require('../models/ExhibitorBooth');

// ── GET /api/exhibitors (public) ──────────────────────
const getAllExhibitors = asyncHandler(async (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;
  const filter = {};

  if (search) {
    filter.$or = [
      { companyName:        { $regex: search, $options: 'i' } },
      { companyDescription: { $regex: search, $options: 'i' } },
      { industry:           { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [exhibitors, total] = await Promise.all([
    ExhibitorProfile.find(filter)
      .populate('user', 'name email')
      .sort({ companyName: 1 })
      .skip(skip)
      .limit(Number(limit)),
    ExhibitorProfile.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: exhibitors.length,
    total,
    data: { exhibitors },
  });
});

// ── GET /api/exhibitors/:id (public) ─────────────────
const getExhibitorById = asyncHandler(async (req, res, next) => {
  const exhibitor = await ExhibitorProfile.findById(req.params.id).populate('user', 'name email');
  if (!exhibitor) return next(new AppError('Exhibitor not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { exhibitor },
  });
});

// ── GET /api/exhibitors/me (exhibitor) ───────────────
const getMyProfile = asyncHandler(async (req, res, next) => {
  let profile = await ExhibitorProfile.findOne({ user: req.user._id });
  if (!profile) {
    profile = await ExhibitorProfile.create({
      user: req.user._id,
      companyName: req.user.name || 'My Company',
      email: req.user.email,
      contactPerson: req.user.name || 'Contact Person',
    });
  }

  res.status(200).json({
    status: 'success',
    data: { profile },
  });
});

// ── PATCH /api/exhibitors/me (exhibitor) ─────────────
const updateMyProfile = asyncHandler(async (req, res, next) => {
  let profile = await ExhibitorProfile.findOne({ user: req.user._id });
  if (!profile) {
    profile = await ExhibitorProfile.create({
      user: req.user._id,
      companyName: req.user.name || 'My Company',
      email: req.user.email,
      contactPerson: req.user.name || 'Contact Person',
    });
  }

  const allowedFields = [
    'companyName', 'companyLogo', 'companyDescription',
    'industry', 'website', 'phone', 'email', 'address',
    'city', 'country', 'contactPerson',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) profile[field] = req.body[field];
  });
  profile.profileCompleted = true;

  await profile.save();

  res.status(200).json({
    status: 'success',
    data: { profile },
  });
});

// ── GET /api/exhibitors/me/booths (exhibitor) ─────────
const getMyBooths = asyncHandler(async (req, res) => {
  const booths = await ExhibitorBooth.find({ exhibitor: req.user._id })
    .populate('event', 'title startDate endDate location status')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: booths.length,
    data: { booths },
  });
});

// ── GET /api/events/:eventId/booths (public) ──────────
const getBoothsByEvent = asyncHandler(async (req, res) => {
  const booths = await ExhibitorBooth.find({ event: req.params.eventId })
    .populate('exhibitorProfile', 'companyName companyLogo industry companyDescription')
    .sort({ boothNumber: 1 });

  res.status(200).json({
    status: 'success',
    results: booths.length,
    data: { booths },
  });
});

// ── POST /api/events/:eventId/booths (admin) ──────────
const assignBooth = asyncHandler(async (req, res) => {
  const booth = await ExhibitorBooth.create({
    ...req.body,
    event: req.params.eventId,
  });

  res.status(201).json({
    status: 'success',
    data: { booth },
  });
});

// ── PATCH /api/booths/:id (admin) ─────────────────────
const updateBooth = asyncHandler(async (req, res, next) => {
  const booth = await ExhibitorBooth.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!booth) return next(new AppError('Booth not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { booth },
  });
});

module.exports = {
  getAllExhibitors,
  getExhibitorById,
  getMyProfile,
  updateMyProfile,
  getMyBooths,
  getBoothsByEvent,
  assignBooth,
  updateBooth,
};
