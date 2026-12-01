const express = require('express');
const { createSession, getSessions, getSessionById, updateSessionStatus, rateSession, acceptSession, rejectSession, cancelSession, completeSession } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createSession);
router.get('/', protect, getSessions);
router.get('/:id', protect, getSessionById);
router.put('/:id/status', protect, updateSessionStatus);
router.put('/:id/accept', protect, acceptSession);
router.put('/:id/reject', protect, rejectSession);
router.put('/:id/cancel', protect, cancelSession);
router.put('/:id/complete', protect, completeSession);
router.put('/:id/rate', protect, rateSession);

module.exports = router;
