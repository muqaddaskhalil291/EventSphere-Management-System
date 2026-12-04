// =====================================================
// Staff Controller (Exhibitor Staff CRUD)
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Staff = require('../models/Staff');

// ── GET /api/exhibitors/me/staff ──────────────────────
const getMyStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.find({ exhibitor: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: staff.length,
    data: { staff },
  });
});

// ── POST /api/exhibitors/me/staff ─────────────────────
const createStaff = asyncHandler(async (req, res) => {
  const { name, role, email, phone, assignedEvent, status } = req.body;

  const member = await Staff.create({
    exhibitor: req.user._id,
    name,
    role,
    email,
    phone,
    assignedEvent,
    status: status || 'Active',
  });

  res.status(201).json({
    status: 'success',
    data: { staff: member },
  });
});

// ── PATCH /api/exhibitors/me/staff/:id ────────────────
const updateStaff = asyncHandler(async (req, res, next) => {
  const member = await Staff.findOne({ _id: req.params.id, exhibitor: req.user._id });
  if (!member) return next(new AppError('Staff member not found.', 404));

  const allowedFields = ['name', 'role', 'email', 'phone', 'assignedEvent', 'status'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) member[field] = req.body[field];
  });

  await member.save();

  res.status(200).json({
    status: 'success',
    data: { staff: member },
  });
});

// ── DELETE /api/exhibitors/me/staff/:id ───────────────
const deleteStaff = asyncHandler(async (req, res, next) => {
  const member = await Staff.findOneAndDelete({ _id: req.params.id, exhibitor: req.user._id });
  if (!member) return next(new AppError('Staff member not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Staff member removed.',
  });
});

module.exports = { getMyStaff, createStaff, updateStaff, deleteStaff };
