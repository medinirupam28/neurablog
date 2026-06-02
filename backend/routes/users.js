const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserProfile,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users
// @access  Private/Admin
router.get('/', protect, authorize('admin'), getUsers);

// @route   GET /api/users/:id/profile
// @desc    Get user profile
// @access  Public
router.get('/:id/profile', getUserProfile);

// @route   GET /api/users/:id
// @desc    Get single user by ID
// @access  Public
router.get('/:id', getUser);

// @route   PUT /api/users/:id
// @desc    Update user profile
// @access  Private
router.put('/:id', protect, updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private
router.delete('/:id', protect, deleteUser);

module.exports = router;
