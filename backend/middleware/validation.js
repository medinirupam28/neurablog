const validator = require('validator');

const validateEmail = (req, res, next) => {
  const { email } = req.body;

  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  next();
};

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters',
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email and password',
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  next();
};

const validatePost = (req, res, next) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: 'Please provide title and content',
    });
  }

  if (title.length < 5) {
    return res.status(400).json({
      success: false,
      message: 'Title must be at least 5 characters',
    });
  }

  if (content.length < 10) {
    return res.status(400).json({
      success: false,
      message: 'Content must be at least 10 characters',
    });
  }

  next();
};

const validateComment = (req, res, next) => {
  const { content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Please provide comment content',
    });
  }

  if (content.length > 1000) {
    return res.status(400).json({
      success: false,
      message: 'Comment cannot be more than 1000 characters',
    });
  }

  next();
};

module.exports = {
  validateEmail,
  validateRegister,
  validateLogin,
  validatePost,
  validateComment,
};
