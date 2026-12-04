// =====================================================
// Product Controller (Exhibitor Products CRUD)
// =====================================================

const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Product = require('../models/Product');

// ── GET /api/exhibitors/me/products ───────────────────
const getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ exhibitor: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: products.length,
    data: { products },
  });
});

// ── POST /api/exhibitors/me/products ──────────────────
const createProduct = asyncHandler(async (req, res) => {
  const { name, category, description, status, image } = req.body;

  const product = await Product.create({
    exhibitor: req.user._id,
    name,
    category,
    description,
    status: status || 'Active',
    image,
  });

  res.status(201).json({
    status: 'success',
    data: { product },
  });
});

// ── PATCH /api/exhibitors/me/products/:id ─────────────
const updateProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findOne({ _id: req.params.id, exhibitor: req.user._id });
  if (!product) return next(new AppError('Product not found.', 404));

  const allowedFields = ['name', 'category', 'description', 'status', 'image'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) product[field] = req.body[field];
  });

  await product.save();

  res.status(200).json({
    status: 'success',
    data: { product },
  });
});

// ── DELETE /api/exhibitors/me/products/:id ────────────
const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findOneAndDelete({ _id: req.params.id, exhibitor: req.user._id });
  if (!product) return next(new AppError('Product not found.', 404));

  res.status(200).json({
    status: 'success',
    message: 'Product deleted.',
  });
});

module.exports = { getMyProducts, createProduct, updateProduct, deleteProduct };
