const express = require('express');
const {
  getMyRegistrations, cancelRegistration, checkInAttendee,
} = require('../controllers/registrationController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

router.get('/my', authorize('attendee'), getMyRegistrations);
router.get('/me', authorize('attendee'), getMyRegistrations);
router.patch('/:id/cancel', authorize('attendee'), cancelRegistration);
router.delete('/:id', authorize('attendee'), cancelRegistration);
router.patch('/:id/checkin', authorize('admin'), checkInAttendee);

module.exports = router;
