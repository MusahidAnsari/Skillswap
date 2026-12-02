const express = require('express');
const { register, login, getProfile, completeOnboarding } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/security');

const router = express.Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.get('/profile', protect, getProfile);
router.post('/complete-onboarding', protect, completeOnboarding);

module.exports = router;
