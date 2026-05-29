const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Validation rules for Register
const registerValidation = [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Please enter a valid email').isEmail(),
    check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
];

// Validation rules for Login
const loginValidation = [
    check('email', 'Please enter a valid email').isEmail(),
    check('password', 'Password is required').notEmpty(),
];

// Public Routes
router.post('/register', registerValidation, registerUser);
router.post('/login', loginValidation, loginUser);

// ✅ Protected Route
router.get('/me', protect, getMe);

module.exports = router;