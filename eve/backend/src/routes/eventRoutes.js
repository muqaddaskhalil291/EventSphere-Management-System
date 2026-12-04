const express = require('express');
const {
  getAllEvents, getEventById, createEvent, updateEvent, deleteEvent, getEventStats,
} = require('../controllers/eventController');
const {
  registerForEvent, getEventRegistrations, checkInAttendee,
} = require('../controllers/registrationController');
const {
  getSessionsByEvent, createSession,
} = require('../controllers/sessionController');
const {
  getBoothsByEvent, assignBooth,
} = require('../controllers/exhibitorController');
const {
  createApplication, getEventApplications,
} = require('../controllers/applicationController');

const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Public — optionally authenticated (controller decides what to show)
router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.get('/:eventId/booths', getBoothsByEvent);

// Authenticated
router.use(protect);

// Attendee
router.post('/:eventId/register', authorize('attendee'), registerForEvent);
router.get('/:eventId/sessions', getSessionsByEvent);

// Exhibitor
router.post('/:eventId/apply', authorize('exhibitor'), createApplication);

// Admin
router.post('/', authorize('admin'), createEvent);
router.patch('/:id', authorize('admin'), updateEvent);
router.delete('/:id', authorize('admin'), deleteEvent);
router.get('/:id/stats', authorize('admin'), getEventStats);
router.get('/:eventId/registrations', authorize('admin'), getEventRegistrations);
router.get('/:eventId/applications', authorize('admin'), getEventApplications);
router.post('/:eventId/sessions', authorize('admin'), createSession);
router.post('/:eventId/booths', authorize('admin'), assignBooth);

module.exports = router;

