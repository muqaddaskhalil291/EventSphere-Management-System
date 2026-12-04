// =====================================================
// Event Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

// ── GET /api/events  (public) ─────────────────────────
const getAllEvents = asyncHandler(async (req, res) => {
  const { status, category, search, page = 1, limit = 12 } = req.query;

  const filter = {};
  // Public users see only published/active events
  if (!req.user || req.user.role !== 'admin') {
    filter.isPublic = true;
    filter.status = { $in: ['Published', 'Active'] };
  } else if (status) {
    filter.status = status;
  }

  if (category) filter.category = category;
  if (search) {
    filter.$or = [
      { title:       { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [events, total] = await Promise.all([
    Event.find(filter)
      .populate('organizer', 'name email')
      .sort({ startDate: 1 })
      .skip(skip)
      .limit(Number(limit)),
    Event.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: events.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: { events },
  });
});

// ── GET /api/events/:id (public) ─────────────────────
const getEventById = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id).populate('organizer', 'name email');
  if (!event) return next(new AppError('Event not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { event },
  });
});

// ── POST /api/events (admin) ──────────────────────────
const createEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.create({ ...req.body, organizer: req.user._id });

  res.status(201).json({
    status: 'success',
    data: { event },
  });
});

// ── PATCH /api/events/:id (admin) ────────────────────
const updateEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('organizer', 'name email');
  if (!event) return next(new AppError('Event not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { event },
  });
});

// ── DELETE /api/events/:id (admin) ───────────────────
const deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) return next(new AppError('Event not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Event deleted successfully.',
  });
});

// ── GET /api/events/:id/stats (admin) ────────────────
const getEventStats = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id);
  if (!event) return next(new AppError('Event not found.', 404));

  const [totalRegs, confirmed, pending, cancelled] = await Promise.all([
    Registration.countDocuments({ event: req.params.id }),
    Registration.countDocuments({ event: req.params.id, status: 'Confirmed' }),
    Registration.countDocuments({ event: req.params.id, status: 'Pending' }),
    Registration.countDocuments({ event: req.params.id, status: 'Cancelled' }),
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      event: event.title,
      capacity: event.capacity,
      totalRegistrations: totalRegs,
      confirmed,
      pending,
      cancelled,
      availableSpots: event.capacity ? event.capacity - confirmed : null,
    },
  });
});

module.exports = { getAllEvents, getEventById, createEvent, updateEvent, deleteEvent, getEventStats };
