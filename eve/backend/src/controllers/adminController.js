// =====================================================
// Admin Dashboard Controller
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const ExhibitorProfile = require('../models/ExhibitorProfile');

// ── GET /api/admin/stats ──────────────────────────────
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalAdmins,
    totalExhibitors,
    totalAttendees,
    totalEvents,
    activeEvents,
    totalRegistrations,
    confirmedRegistrations,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'admin' }),
    User.countDocuments({ role: 'exhibitor' }),
    User.countDocuments({ role: 'attendee' }),
    Event.countDocuments(),
    Event.countDocuments({ status: { $in: ['Published', 'Active'] } }),
    Registration.countDocuments(),
    Registration.countDocuments({ status: 'Confirmed' }),
  ]);

  // Recent events
  const recentEvents = await Event.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('organizer', 'name');

  // Recent registrations
  const recentRegistrations = await Registration.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('attendee', 'name email')
    .populate('event', 'title');

  // Monthly registration trend (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyTrend = await Registration.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year:  { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      users: { total: totalUsers, admins: totalAdmins, exhibitors: totalExhibitors, attendees: totalAttendees },
      events: { total: totalEvents, active: activeEvents },
      registrations: { total: totalRegistrations, confirmed: confirmedRegistrations },
      recentEvents,
      recentRegistrations,
      monthlyTrend,
    },
  });
});

module.exports = { getDashboardStats };
