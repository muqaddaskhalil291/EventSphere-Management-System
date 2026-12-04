const express = require('express');
const {
  getSessionById, updateSession, deleteSession,
  registerForSession, cancelSessionRegistration, getMySessionRegistrations,
} = require('../controllers/sessionController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

// Attendee
router.get('/my', authorize('attendee'), getMySessionRegistrations);
router.get('/me', authorize('attendee'), getMySessionRegistrations);
router.get('/me/registrations', authorize('attendee'), getMySessionRegistrations);
router.post('/:id/register', authorize('attendee'), registerForSession);
router.delete('/:id/register', authorize('attendee'), cancelSessionRegistration);
router.patch('/:id/cancel', authorize('attendee'), cancelSessionRegistration);

// All authenticated
router.get('/:id', getSessionById);

// Admin
router.patch('/:id', authorize('admin'), updateSession);
router.delete('/:id', authorize('admin'), deleteSession);

module.exports = router;
