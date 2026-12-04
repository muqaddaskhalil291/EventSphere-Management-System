// =====================================================
// Registration Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Registration = require('../models/Registration');
const Event = require('../models/Event');

// ── POST /api/events/:eventId/register (attendee) ─────
const registerForEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return next(new AppError('Event not found.', 404));

  if (!['Published', 'Active'].includes(event.status)) {
    return next(new AppError('Registration is not open for this event.', 400));
  }

  if (event.registrationDeadline && new Date() > event.registrationDeadline) {
    return next(new AppError('Registration deadline has passed.', 400));
  }

  const existing = await Registration.findOne({
    event: req.params.eventId,
    attendee: req.user._id,
  });
  if (existing) {
    if (existing.status !== 'Cancelled') {
      return next(new AppError('You are already registered for this event.', 400));
    }
    existing.status = 'Confirmed';
    existing.ticketType = req.body.ticketType || 'Standard';
    await existing.save();
    await Event.findByIdAndUpdate(req.params.eventId, { $inc: { totalRegistrations: 1 } });
    return res.status(201).json({
      status: 'success',
      data: { registration: existing },
    });
  }

  const registration = await Registration.create({
    event:      req.params.eventId,
    attendee:   req.user._id,
    ticketType: req.body.ticketType || 'Standard',
    status:     'Confirmed',
  });

  // Increment event counter
  await Event.findByIdAndUpdate(req.params.eventId, { $inc: { totalRegistrations: 1 } });

  res.status(201).json({
    status: 'success',
    data: { registration },
  });
});

// ── DELETE /api/registrations/:id (attendee) ──────────
const cancelRegistration = asyncHandler(async (req, res, next) => {
  const reg = await Registration.findOne({
    _id:      req.params.id,
    attendee: req.user._id,
  });
  if (!reg) return next(new AppError('Registration not found.', 404));

  if (reg.status === 'Cancelled') {
    return next(new AppError('This registration is already cancelled.', 400));
  }

  reg.status = 'Cancelled';
  await reg.save();

  await Event.findByIdAndUpdate(reg.event, { $inc: { totalRegistrations: -1 } });

  res.status(200).json({
    status: 'success',
    message: 'Registration cancelled successfully.',
    data: { registration: reg },
  });
});

// ── GET /api/registrations/my (attendee) ──────────────
const getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({ attendee: req.user._id })
    .populate('event', 'title startDate endDate location status coverImage')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: registrations.length,
    data: { registrations },
  });
});

// ── GET /api/events/:eventId/registrations (admin) ────
const getEventRegistrations = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = { event: req.params.eventId };
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [registrations, total] = await Promise.all([
    Registration.find(filter)
      .populate('attendee', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Registration.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: registrations.length,
    total,
    data: { registrations },
  });
});

// ── PATCH /api/registrations/:id/checkin (admin) ──────
const checkInAttendee = asyncHandler(async (req, res, next) => {
  const reg = await Registration.findByIdAndUpdate(
    req.params.id,
    { checkedIn: true, checkedInAt: new Date(), status: 'Attended' },
    { new: true }
  ).populate('attendee', 'name email');

  if (!reg) return next(new AppError('Registration not found.', 404));

  res.status(200).json({
    status: 'success',
    message: `${reg.attendee.name} checked in successfully.`,
    data: { registration: reg },
  });
});

module.exports = {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventRegistrations,
  checkInAttendee,
};
