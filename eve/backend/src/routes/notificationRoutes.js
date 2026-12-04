const express = require('express');
const {
  getMyNotifications, markAsRead, markAllAsRead, deleteNotification, createNotification,
} = require('../controllers/notificationController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

router.get('/', getMyNotifications);
router.patch('/mark-all-read', markAllAsRead);
router.patch('/:id/read', markAsRead);
router.delete('/:id', deleteNotification);

// Admin — broadcast
router.post('/', authorize('admin'), createNotification);

module.exports = router;
