const express = require('express');
const { register, verifyOTP, resendOTP, login, getProfile, completeOnboarding } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authLimiter, otpLimiter } = require('../middleware/security');

const router = express.Router();

router.post('/register', authLimiter, register);
router.post('/verify-otp', otpLimiter, verifyOTP);
router.post('/resend-otp', otpLimiter, resendOTP);
router.post('/login', authLimiter, login);
router.get('/profile', protect, getProfile);
router.post('/complete-onboarding', protect, completeOnboarding);

module.exports = router;
