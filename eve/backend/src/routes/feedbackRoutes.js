const express = require('express');
const { submitFeedback, getMyFeedback, getAllFeedback, deleteFeedback } = require('../controllers/feedbackController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

// Attendee
router.post('/', authorize('attendee'), submitFeedback);
router.get('/me', authorize('attendee'), getMyFeedback);

// Admin
router.get('/', authorize('admin'), getAllFeedback);
router.delete('/:id', authorize('admin'), deleteFeedback);

module.exports = router;
