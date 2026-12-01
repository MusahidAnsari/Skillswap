const express = require('express');
const { getMyProfile, updateMyProfile, getUserById, uploadProfileImage, getLeaderboard } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/me', protect, getMyProfile);
router.put('/me', protect, updateMyProfile);
router.post('/upload', protect, upload.single('image'), uploadProfileImage);
router.get('/leaderboard/top', getLeaderboard);
router.get('/:id', getUserById);

module.exports = router;
