const express = require('express');
const {
  getAllExhibitors, getExhibitorById,
  getMyProfile, updateMyProfile, getMyBooths,
  updateBooth,
} = require('../controllers/exhibitorController');
const { getMyProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { getMyStaff, createStaff, updateStaff, deleteStaff } = require('../controllers/staffController');
const protect = require('../middleware/protect');
const authorize = require('../middleware/authorize');

const router = express.Router();

// Exhibitor self-service (must be defined BEFORE parametric /:id route)
router.get('/me', protect, authorize('exhibitor'), getMyProfile);
router.patch('/me', protect, authorize('exhibitor'), updateMyProfile);
router.get('/me/profile', protect, authorize('exhibitor'), getMyProfile);
router.patch('/me/profile', protect, authorize('exhibitor'), updateMyProfile);
router.get('/me/booths', protect, authorize('exhibitor'), getMyBooths);

// Exhibitor Products CRUD
router.get('/me/products', protect, authorize('exhibitor'), getMyProducts);
router.post('/me/products', protect, authorize('exhibitor'), createProduct);
router.patch('/me/products/:id', protect, authorize('exhibitor'), updateProduct);
router.delete('/me/products/:id', protect, authorize('exhibitor'), deleteProduct);

// Exhibitor Staff CRUD
router.get('/me/staff', protect, authorize('exhibitor'), getMyStaff);
router.post('/me/staff', protect, authorize('exhibitor'), createStaff);
router.patch('/me/staff/:id', protect, authorize('exhibitor'), updateStaff);
router.delete('/me/staff/:id', protect, authorize('exhibitor'), deleteStaff);

// Public
router.get('/', getAllExhibitors);
router.get('/:id', getExhibitorById);

// Admin
router.patch('/booths/:id', protect, authorize('admin'), updateBooth);

module.exports = router;
