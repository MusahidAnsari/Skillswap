const express = require('express');
const { getSessionMessages, markAsRead } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/session/:sessionId', protect, getSessionMessages);
router.put('/session/:sessionId/read', protect, markAsRead);

module.exports = router;
