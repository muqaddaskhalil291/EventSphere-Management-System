// =====================================================
// User Controller (Admin)
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const User = require('../models/User');

// ── GET /api/users  (admin only) ──────────────────────
const getAllUsers = asyncHandler(async (req, res) => {
  const { role, isActive, search, page = 1, limit = 20 } = req.query;

  const filter = {};
  if (role) filter.role = role;
  if (isActive !== undefined) filter.isActive = isActive === 'true';
  if (search) {
    filter.$or = [
      { name:  { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: users.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: { users },
  });
});

// ── GET /api/users/:id ────────────────────────────────
const getUserById = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new AppError('User not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { user },
  });
});

// ── PATCH /api/users/:id ──────────────────────────────
const updateUser = asyncHandler(async (req, res, next) => {
  // Prevent password update through this route
  const { password, ...updateData } = req.body;

  const user = await User.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });
  if (!user) return next(new AppError('User not found.', 404));

  res.status(200).json({
    status: 'success',
    data: { user },
  });
});

// ── DELETE /api/users/:id (soft delete) ──────────────
const deactivateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );
  if (!user) return next(new AppError('User not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'User deactivated successfully.',
    data: { user },
  });
});

// ── PATCH /api/users/:id/activate ────────────────────
const activateUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: true },
    { new: true }
  );
  if (!user) return next(new AppError('User not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'User activated successfully.',
    data: { user },
  });
});

module.exports = { getAllUsers, getUserById, updateUser, deactivateUser, activateUser };
