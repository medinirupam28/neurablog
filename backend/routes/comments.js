const express = require('express');
const router = express.Router();
const {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment,
  likeComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const { validateComment } = require('../middleware/validation');

// @route   GET /api/comments/post/:postId
// @desc    Get all comments for a post
// @access  Public
router.get('/post/:postId', getComments);

// @route   GET /api/comments/:id
// @desc    Get single comment
// @access  Public
router.get('/:id', getComment);

// @route   POST /api/comments
// @desc    Create comment
// @access  Private
router.post('/', protect, validateComment, createComment);

// @route   PUT /api/comments/:id
// @desc    Update comment
// @access  Private
router.put('/:id', protect, validateComment, updateComment);

// @route   DELETE /api/comments/:id
// @desc    Delete comment
// @access  Private
router.delete('/:id', protect, deleteComment);

// @route   PUT /api/comments/:id/like
// @desc    Like/Unlike comment
// @access  Private
router.put('/:id/like', protect, likeComment);

module.exports = router;
