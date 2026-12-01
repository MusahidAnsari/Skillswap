const express = require('express');
const { getAnalytics } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Admin middleware (check if user is admin)
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

router.get('/analytics', protect, adminOnly, getAnalytics);

module.exports = router;