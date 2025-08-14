const express = require('express');
const router = express.Router();
const {
    addOrderItems,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    getMyOrders,
    getOrders,
    deleteOrder,
    updateOrderStatus
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/orders
// @route   GET /api/orders (Admin only)
router.route('/')
    .post(protect, addOrderItems)
    .get(protect, authorize('admin'), getOrders);

// @route   GET /api/orders/myorders
router.get('/myorders', protect, getMyOrders);

// @route   GET /api/orders/:id
// @route   DELETE /api/orders/:id (Admin only)
router.route('/:id')
    .get(protect, getOrderById)
    .delete(protect, authorize('admin'), deleteOrder);

// @route   PUT /api/orders/:id/pay
router.put('/:id/pay', protect, updateOrderToPaid);

// @route   PUT /api/orders/:id/deliver
router.put('/:id/deliver', protect, authorize('admin'), updateOrderToDelivered);

// @route   PUT /api/orders/:id/status
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

module.exports = router;
