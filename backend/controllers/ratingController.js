const Rating = require('../models/Rating');
const Session = require('../models/Session');
const User = require('../models/User');
const { checkAndAwardBadges } = require('../utils/gamification');

exports.createRating = async (req, res) => {
  try {
    const { sessionId, rating, feedback } = req.body;
    const reviewerId = req.user.id;

    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    if (session.status !== 'completed') return res.status(400).json({ message: 'Can only rate completed sessions' });
    if (session.learner.toString() !== reviewerId) return res.status(403).json({ message: 'Only learner can rate' });

    const existingRating = await Rating.findOne({ session: sessionId });
    if (existingRating) return res.status(400).json({ message: 'Session already rated' });

    const newRating = await Rating.create({
      session: sessionId,
      reviewer: reviewerId,
      reviewee: session.teacher,
      rating,
      feedback
    });

    const ratings = await Rating.find({ reviewee: session.teacher });
    const avgRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;
    await User.findByIdAndUpdate(session.teacher, { 
      rating: avgRating.toFixed(2), 
      totalRatings: ratings.length 
    });

    await Session.findByIdAndUpdate(sessionId, { isRated: true, rating, feedback });
    await checkAndAwardBadges(session.teacher);
    await checkAndAwardBadges(reviewerId);

    res.status(201).json({ message: 'Rating submitted', rating: newRating });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name profileImage')
      .populate('session', 'skill scheduledTime')
      .sort('-createdAt');
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
