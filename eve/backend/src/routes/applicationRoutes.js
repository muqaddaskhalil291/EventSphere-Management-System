const express = require('express');
const {
  getMyApplications,
  getApplicationById,
  withdrawApplication,
  getAllApplications,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect);

// Exhibitor
router.get('/me', authorize('exhibitor'), getMyApplications);
router.get('/my', authorize('exhibitor'), getMyApplications);
router.patch('/:id/withdraw', authorize('exhibitor'), withdrawApplication);

// Shared / Authenticated
router.get('/:id', getApplicationById);

// Admin
router.get('/', authorize('admin'), getAllApplications);
router.patch('/:id/status', authorize('admin'), updateApplicationStatus);

module.exports = router;
