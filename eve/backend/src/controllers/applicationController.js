// =====================================================
// Exhibitor Application Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const ExhibitorApplication = require('../models/ExhibitorApplication');
const ExhibitorProfile = require('../models/ExhibitorProfile');
const Event = require('../models/Event');
const ExhibitorBooth = require('../models/ExhibitorBooth');

// ── POST /api/events/:eventId/apply (exhibitor) ───────
const createApplication = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return next(new AppError('Event not found.', 404));

  const profile = await ExhibitorProfile.findOne({ user: req.user._id });

  // Check if an application already exists
  const existing = await ExhibitorApplication.findOne({
    event: req.params.eventId,
    exhibitor: req.user._id,
  });

  if (existing && existing.status !== 'Withdrawn') {
    return next(new AppError('You have already submitted an application for this event.', 400));
  }

  const appData = {
    event: req.params.eventId,
    exhibitor: req.user._id,
    exhibitorProfile: profile ? profile._id : undefined,
    companyName: req.body.companyName || (profile ? profile.companyName : req.user.name),
    contactPerson: req.body.contactPerson || (profile ? profile.contactPerson : req.user.name),
    email: req.body.email || (profile ? profile.email : req.user.email),
    phone: req.body.phone || (profile ? profile.phone : ''),
    category: req.body.category || req.body.industry || (profile ? profile.industry : 'Other'),
    requestedBoothType: req.body.requestedBoothType || req.body.boothType || 'Standard',
    productsDescription: req.body.productsDescription || req.body.description || (profile ? profile.companyDescription : ''),
    specialRequirements: req.body.specialRequirements || req.body.notes || '',
    status: 'Pending',
  };

  let application;
  if (existing && existing.status === 'Withdrawn') {
    application = await ExhibitorApplication.findByIdAndUpdate(
      existing._id,
      { ...appData, status: 'Pending', applicationDate: new Date() },
      { new: true, runValidators: true }
    );
  } else {
    application = await ExhibitorApplication.create(appData);
  }

  res.status(201).json({
    status: 'success',
    data: { application },
  });
});

// ── GET /api/applications/me (exhibitor) ──────────────
const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await ExhibitorApplication.find({ exhibitor: req.user._id })
    .populate('event', 'title startDate endDate location status coverImage')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: applications.length,
    data: { applications },
  });
});

// ── GET /api/applications/:id (exhibitor/admin) ───────
const getApplicationById = asyncHandler(async (req, res, next) => {
  const application = await ExhibitorApplication.findById(req.params.id)
    .populate('event', 'title startDate endDate location status')
    .populate('exhibitor', 'name email')
    .populate('exhibitorProfile');

  if (!application) return next(new AppError('Application not found.', 404));

  // Check authorization if user is exhibitor
  if (req.user.role === 'exhibitor' && String(application.exhibitor._id || application.exhibitor) !== String(req.user._id)) {
    return next(new AppError('You are not authorized to view this application.', 403));
  }

  res.status(200).json({
    status: 'success',
    data: { application },
  });
});

// ── PATCH /api/applications/:id/withdraw (exhibitor) ──
const withdrawApplication = asyncHandler(async (req, res, next) => {
  const application = await ExhibitorApplication.findOne({
    _id: req.params.id,
    exhibitor: req.user._id,
  });

  if (!application) return next(new AppError('Application not found.', 404));

  if (application.status === 'Withdrawn') {
    return next(new AppError('Application is already withdrawn.', 400));
  }

  application.status = 'Withdrawn';
  await application.save();

  res.status(200).json({
    status: 'success',
    message: 'Application withdrawn successfully.',
    data: { application },
  });
});

// ── GET /api/events/:eventId/applications (admin) ─────
const getEventApplications = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = { event: req.params.eventId };
  if (status) filter.status = status;

  const applications = await ExhibitorApplication.find(filter)
    .populate('exhibitor', 'name email')
    .populate('exhibitorProfile')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: applications.length,
    data: { applications },
  });
});

// ── GET /api/applications (admin) ─────────────────────
const getAllApplications = asyncHandler(async (req, res) => {
  const { status, eventId } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (eventId) filter.event = eventId;

  const applications = await ExhibitorApplication.find(filter)
    .populate('event', 'title startDate endDate')
    .populate('exhibitor', 'name email')
    .populate('exhibitorProfile')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: applications.length,
    data: { applications },
  });
});

// ── PATCH /api/applications/:id/status (admin) ────────
const updateApplicationStatus = asyncHandler(async (req, res, next) => {
  const { status, boothNumber, rejectionReason } = req.body;

  if (!['Approved', 'Rejected', 'Pending', 'Withdrawn'].includes(status)) {
    return next(new AppError('Invalid application status.', 400));
  }

  const application = await ExhibitorApplication.findById(req.params.id);
  if (!application) return next(new AppError('Application not found.', 404));

  application.status = status;
  if (boothNumber) application.boothNumber = boothNumber;
  if (rejectionReason) application.rejectionReason = rejectionReason;

  await application.save();

  // If approved and boothNumber specified, assign/create booth
  if (status === 'Approved' && boothNumber) {
    let booth = await ExhibitorBooth.findOne({
      event: application.event,
      boothNumber: boothNumber,
    });

    if (booth) {
      booth.exhibitor = application.exhibitor;
      booth.exhibitorProfile = application.exhibitorProfile;
      booth.status = 'occupied';
      await booth.save();
    }
  }

  res.status(200).json({
    status: 'success',
    data: { application },
  });
});

module.exports = {
  createApplication,
  getMyApplications,
  getApplicationById,
  withdrawApplication,
  getEventApplications,
  getAllApplications,
  updateApplicationStatus,
};
