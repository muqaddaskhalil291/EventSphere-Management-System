// =====================================================
// Session Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Session = require('../models/Session');
const SessionRegistration = require('../models/SessionRegistration');

// ── GET /api/events/:eventId/sessions ─────────────────
const getSessionsByEvent = asyncHandler(async (req, res) => {
  const sessions = await Session.find({ event: req.params.eventId }).sort({ date: 1, startTime: 1 });

  res.status(200).json({
    status: 'success',
    results: sessions.length,
    data: { sessions },
  });
});

// ── GET /api/sessions/:id ─────────────────────────────
const getSessionById = asyncHandler(async (req, res, next) => {
  const session = await Session.findById(req.params.id).populate('event', 'title startDate endDate');
  if (!session) return next(new AppError('Session not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { session },
  });
});

// ── POST /api/events/:eventId/sessions (admin) ────────
const createSession = asyncHandler(async (req, res) => {
  const session = await Session.create({ ...req.body, event: req.params.eventId });

  res.status(201).json({
    status: 'success',
    data: { session },
  });
});

// ── PATCH /api/sessions/:id (admin) ──────────────────
const updateSession = asyncHandler(async (req, res, next) => {
  const session = await Session.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!session) return next(new AppError('Session not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { session },
  });
});

// ── DELETE /api/sessions/:id (admin) ─────────────────
const deleteSession = asyncHandler(async (req, res, next) => {
  const session = await Session.findByIdAndDelete(req.params.id);
  if (!session) return next(new AppError('Session not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Session deleted successfully.',
  });
});

// ── POST /api/sessions/:id/register (attendee) ────────
const registerForSession = asyncHandler(async (req, res, next) => {
  const session = await Session.findById(req.params.id);
  if (!session) return next(new AppError('Session not found.', 404));

  if (session.totalRegistrations >= session.capacity) {
    return next(new AppError('This session is at full capacity.', 400));
  }

  const existing = await SessionRegistration.findOne({
    session: req.params.id,
    attendee: req.user._id,
  });
  if (existing) {
    return next(new AppError('You are already registered for this session.', 400));
  }

  const reg = await SessionRegistration.create({
    session: req.params.id,
    attendee: req.user._id,
    event: session.event,
  });

  // Increment counter
  await Session.findByIdAndUpdate(req.params.id, { $inc: { totalRegistrations: 1 } });

  res.status(201).json({
    status: 'success',
    data: { registration: reg },
  });
});

// ── DELETE /api/sessions/:id/register (attendee) ──────
const cancelSessionRegistration = asyncHandler(async (req, res, next) => {
  const reg = await SessionRegistration.findOneAndDelete({
    session: req.params.id,
    attendee: req.user._id,
  });
  if (!reg) return next(new AppError('Session registration not found.', 404));

  await Session.findByIdAndUpdate(req.params.id, { $inc: { totalRegistrations: -1 } });

  res.status(200).json({
    status: 'success',
    message: 'Session registration cancelled.',
  });
});

// ── GET /api/sessions/my (attendee) ───────────────────
const getMySessionRegistrations = asyncHandler(async (req, res) => {
  const registrations = await SessionRegistration.find({ attendee: req.user._id })
    .populate({ path: 'session', populate: { path: 'event', select: 'title' } })
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: registrations.length,
    data: { registrations },
  });
});

module.exports = {
  getSessionsByEvent,
  getSessionById,
  createSession,
  updateSession,
  deleteSession,
  registerForSession,
  cancelSessionRegistration,
  getMySessionRegistrations,
};
