const express = require('express');
const router = express.Router();
const {
    getUsers,
    deleteUser,
    getUserById,
    updateUser,
    getUserStats
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/users/stats
router.get('/stats', protect, authorize('admin'), getUserStats);

// @route   GET /api/users
router.get('/', protect, authorize('admin'), getUsers);

// @route   GET /api/users/:id
// @route   PUT /api/users/:id
// @route   DELETE /api/users/:id
router.route('/:id')
    .get(protect, authorize('admin'), getUserById)
    .put(protect, authorize('admin'), updateUser)
    .delete(protect, authorize('admin'), deleteUser);

module.exports = router;
