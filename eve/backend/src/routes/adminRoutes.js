const express = require('express');
const { getDashboardStats } = require('../controllers/adminController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/stats', getDashboardStats);

module.exports = router;
