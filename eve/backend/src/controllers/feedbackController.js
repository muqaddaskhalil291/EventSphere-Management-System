// =====================================================
// Feedback Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Feedback = require('../models/Feedback');

// ── POST /api/feedback ────────────────────────────────
const submitFeedback = asyncHandler(async (req, res) => {
  const { event, session, type, rating, comment, isPublic } = req.body;

  const feedback = await Feedback.create({
    user: req.user._id,
    event: event || null,
    session: session || null,
    type: type || 'general',
    rating,
    comment,
    isPublic: isPublic !== undefined ? isPublic : true,
  });

  res.status(201).json({
    status: 'success',
    data: { feedback },
  });
});

// ── GET /api/feedback/me ──────────────────────────────
const getMyFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find({ user: req.user._id })
    .populate('event', 'title')
    .populate('session', 'title')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: feedback.length,
    data: { feedback },
  });
});

// ── GET /api/feedback (admin) ─────────────────────────
const getAllFeedback = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, type } = req.query;
  const filter = {};
  if (type) filter.type = type;

  const skip = (Number(page) - 1) * Number(limit);
  const [feedback, total] = await Promise.all([
    Feedback.find(filter)
      .populate('user', 'name email')
      .populate('event', 'title')
      .populate('session', 'title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Feedback.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: feedback.length,
    total,
    data: { feedback },
  });
});

// ── DELETE /api/feedback/:id (admin) ──────────────────
const deleteFeedback = asyncHandler(async (req, res, next) => {
  const feedback = await Feedback.findByIdAndDelete(req.params.id);
  if (!feedback) return next(new AppError('Feedback not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Feedback deleted.',
  });
});

module.exports = { submitFeedback, getMyFeedback, getAllFeedback, deleteFeedback };
