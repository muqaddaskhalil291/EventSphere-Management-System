const express = require('express');
const { getAllUsers, getUserById, updateUser, deactivateUser, activateUser } = require('../controllers/userController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

// All user routes require admin
router.use(protect, authorize('admin'));

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.patch('/:id', updateUser);
router.patch('/:id/deactivate', deactivateUser);
router.patch('/:id/activate', activateUser);

module.exports = router;
