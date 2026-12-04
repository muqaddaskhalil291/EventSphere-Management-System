const express = require('express');
const { getMyProfile, updateMyProfile, getAllAttendees } = require('../controllers/attendeeController');
const { getMyBookmarks, toggleSessionBookmark, toggleExhibitorFavorite } = require('../controllers/bookmarkController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

router.get('/me', authorize('attendee'), getMyProfile);
router.patch('/me', authorize('attendee'), updateMyProfile);

// Bookmarks
router.get('/me/bookmarks', authorize('attendee'), getMyBookmarks);
router.post('/me/bookmarks/sessions/:sessionId', authorize('attendee'), toggleSessionBookmark);
router.post('/me/bookmarks/exhibitors/:exhibitorId', authorize('attendee'), toggleExhibitorFavorite);

router.get('/', authorize('admin'), getAllAttendees);

module.exports = router;
