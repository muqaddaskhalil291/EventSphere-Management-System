// =====================================================
// Notification Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Notification = require('../models/Notification');

// ── GET /api/notifications ────────────────────────────
const getMyNotifications = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, unreadOnly } = req.query;
  const filter = { user: req.user._id };
  if (unreadOnly === 'true') filter.isRead = false;

  const skip = (Number(page) - 1) * Number(limit);
  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Notification.countDocuments(filter),
    Notification.countDocuments({ user: req.user._id, isRead: false }),
  ]);

  res.status(200).json({
    status: 'success',
    results: notifications.length,
    total,
    unreadCount,
    data: { notifications },
  });
});

// ── PATCH /api/notifications/:id/read ─────────────────
const markAsRead = asyncHandler(async (req, res, next) => {
  const notif = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true, readAt: new Date() },
    { new: true }
  );
  if (!notif) return next(new AppError('Notification not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { notification: notif },
  });
});

// ── PATCH /api/notifications/mark-all-read ────────────
const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    { user: req.user._id, isRead: false },
    { isRead: true, readAt: new Date() }
  );

  res.status(200).json({
    status: 'success',
    message: 'All notifications marked as read.',
  });
});

// ── DELETE /api/notifications/:id ─────────────────────
const deleteNotification = asyncHandler(async (req, res, next) => {
  const notif = await Notification.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!notif) return next(new AppError('Notification not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Notification deleted.',
  });
});

// ── POST /api/notifications (admin — broadcast) ───────
const createNotification = asyncHandler(async (req, res) => {
  const { userId, type, title, message, link } = req.body;
  const notif = await Notification.create({ user: userId, type, title, message, link });

  res.status(201).json({
    status: 'success',
    data: { notification: notif },
  });
});

module.exports = {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  createNotification,
};
