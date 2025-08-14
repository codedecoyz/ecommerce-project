const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductReview,
    getTopProducts
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/products/top
router.get('/top', getTopProducts);

// @route   GET /api/products
// @route   POST /api/products
router.route('/')
    .get(getProducts)
    .post(protect, authorize('admin'), createProduct);

// @route   GET /api/products/:id
// @route   PUT /api/products/:id  
// @route   DELETE /api/products/:id
router.route('/:id')
    .get(getProductById)
    .put(protect, authorize('admin'), updateProduct)
    .delete(protect, authorize('admin'), deleteProduct);

// @route   POST /api/products/:id/reviews
router.post('/:id/reviews', protect, createProductReview);

module.exports = router;
