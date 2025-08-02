const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegistration, validateLogin } = require('../utils/validators');

// User Registration
router.post('/register', validateRegistration, authController.register);

// User Login
router.post('/login', validateLogin, authController.login);

// Password Reset (to be implemented)
router.post('/reset-password', authController.resetPassword);

module.exports = router;