const Session = require('../models/Session');
const User = require('../models/User');
const { checkAndAwardBadges } = require('../utils/gamification');

const createSession = async (req, res) => {
  try {
    const { teacher, skill, scheduledTime, duration, creditCost } = req.body;
    
    if (teacher === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot book session with yourself' });
    }
    
    const learner = await User.findById(req.user._id);
    const cost = creditCost || 50; // Use 50 coins to book a session
    
    if (learner.credits < cost) {
      return res.status(400).json({ message: 'Insufficient coins' });
    }
    
    const session = await Session.create({
      teacher,
      learner: req.user._id,
      skill,
      scheduledTime,
      duration: duration || 60,
      creditCost: cost,
      status: 'pending'
    });
    
    const populatedSession = await Session.findById(session._id)
      .populate('teacher', 'name email')
      .populate('learner', 'name email')
      .populate('skill');
    
    res.status(201).json(populatedSession);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({
      $or: [{ teacher: req.user._id }, { learner: req.user._id }]
    })
      .populate('teacher', 'name email')
      .populate('learner', 'name email')
      .populate('skill')
      .sort('-createdAt');
    
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSessionStatus = async (req, res) => {
  const session = await Session.findById(req.params.id);
  
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  
  const { status } = req.body;
  const oldStatus = session.status;
  
  // Validate status transitions
  if (oldStatus === 'completed' || oldStatus === 'rejected') {
    return res.status(400).json({ message: 'Cannot update completed or rejected session' });
  }
  
  // Only teacher can accept/reject
  if ((status === 'accepted' || status === 'rejected') && session.teacher.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Only teacher can accept/reject' });
  }
  
  // Start transaction for complex coin operations
  const session_ = await Session.startSession();
  try {
    await session_.withTransaction(async () => {
      // Update session status
      session.status = status;
      await session.save({ session: session_ });
      
      // Coin logic based on status transition
      if (status === 'accepted' && oldStatus === 'pending') {
        // Deduct coins from learner when accepted (50 coins)
        const learner = await User.findByIdAndUpdate(session.learner, { 
          $inc: { credits: -50 } 
        }, { session: session_ });
        
        if (learner.credits < 0) {
          throw new Error('Learner has insufficient coins');
        }
      }
      
      if (status === 'completed' && oldStatus === 'accepted') {
        // Give 50 coins to teacher and learner (100 coins total earned)
        await User.findByIdAndUpdate(session.teacher, { 
          $inc: { credits: 50, totalSessions: 1 } 
        }, { session: session_ });
        await User.findByIdAndUpdate(session.learner, { 
          $inc: { credits: 50, totalSessions: 1 } 
        }, { session: session_ });
      }
      
      if ((status === 'cancelled' || status === 'rejected') && oldStatus === 'accepted') {
        // Deduct 50 coins from learner if cancelled/rejected after acceptance
        await User.findByIdAndUpdate(session.learner, { $inc: { credits: -50 } }, { session: session_ });
      }
      
      const updatedSession = await Session.findById(session._id)
        .populate('teacher', 'name email')
        .populate('learner', 'name email')
        .populate('skill');
      
      res.json(updatedSession);
    });
  } catch (error) {
    await session_.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    await session_.endSession();
  }
};

const rateSession = async (req, res) => {
  try {
    const { rating, feedback } = req.body;
    const session = await Session.findById(req.params.id);
    
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }
    
    if (session.status !== 'completed') {
      return res.status(400).json({ message: 'Can only rate completed sessions' });
    }
    
    if (session.isRated) {
      return res.status(400).json({ message: 'Session already rated' });
    }
    
    if (session.learner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only learner can rate' });
    }
    
    session.rating = rating;
    session.feedback = feedback;
    session.isRated = true;
    await session.save();
    
    const teacher = await User.findById(session.teacher);
    const newTotal = teacher.totalRatings + 1;
    const newRating = ((teacher.rating * teacher.totalRatings) + rating) / newTotal;
    
    teacher.rating = newRating;
    teacher.totalRatings = newTotal;
    await teacher.save();
    
    const updatedSession = await Session.findById(session._id)
      .populate('teacher', 'name email')
      .populate('learner', 'name email')
      .populate('skill');
    
    res.json(updatedSession);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const acceptSession = async (req, res) => {
  const session = await Session.findById(req.params.id);
  
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  
  if (session.teacher.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Only teacher can accept' });
  }
  
  if (session.status !== 'pending') {
    return res.status(400).json({ message: 'Can only accept pending sessions' });
  }
  
  const session_ = await Session.startSession();
  try {
    await session_.withTransaction(async () => {
      const learner = await User.findById(session.learner);
      if (learner.credits < 50) {
        throw new Error('Learner has insufficient coins');
      }
      
      await User.findByIdAndUpdate(session.learner, { $inc: { credits: -50 } }, { session: session_ });
      session.status = 'accepted';
      await session.save({ session: session_ });
      
      const updatedSession = await Session.findById(session._id)
        .populate('teacher', 'name email')
        .populate('learner', 'name email')
        .populate('skill');
      
      res.json(updatedSession);
    });
  } catch (error) {
    await session_.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    await session_.endSession();
  }
};

const rejectSession = async (req, res) => {
  const session = await Session.findById(req.params.id);
  
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  
  if (session.teacher.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Only teacher can reject' });
  }
  
  if (session.status !== 'pending') {
    return res.status(400).json({ message: 'Can only reject pending sessions' });
  }
  
  const session_ = await Session.startSession();
  try {
    await session_.withTransaction(async () => {
      session.status = 'rejected';
      await session.save({ session: session_ });
      
      const updatedSession = await Session.findById(session._id)
        .populate('teacher', 'name email')
        .populate('learner', 'name email')
        .populate('skill');
      
      res.json(updatedSession);
    });
  } catch (error) {
    await session_.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    await session_.endSession();
  }
};

const cancelSession = async (req, res) => {
  const session = await Session.findById(req.params.id);
  
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  
  const isTeacher = session.teacher.toString() === req.user._id.toString();
  const isLearner = session.learner.toString() === req.user._id.toString();
  
  if (!isTeacher && !isLearner) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  
  if (session.status === 'completed' || session.status === 'rejected') {
    return res.status(400).json({ message: 'Cannot cancel completed or rejected session' });
  }
  
  const session_ = await Session.startSession();
  try {
    await session_.withTransaction(async () => {
      if (session.status === 'accepted') {
        await User.findByIdAndUpdate(session.learner, { $inc: { credits: session.creditCost } }, { session: session_ });
      }
      
      session.status = 'cancelled';
      await session.save({ session: session_ });
      
      const updatedSession = await Session.findById(session._id)
        .populate('teacher', 'name email')
        .populate('learner', 'name email')
        .populate('skill');
      
      res.json(updatedSession);
    });
  } catch (error) {
    await session_.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    await session_.endSession();
  }
};

const completeSession = async (req, res) => {
  const session = await Session.findById(req.params.id);
  
  if (!session) {
    return res.status(404).json({ message: 'Session not found' });
  }
  
  if (session.teacher.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Only teacher can complete' });
  }
  
  if (session.status !== 'accepted') {
    return res.status(400).json({ message: 'Can only complete accepted sessions' });
  }
  
  const session_ = await Session.startSession();
  try {
    await session_.withTransaction(async () => {
      // Give 50 coins to teacher and learner (100 coins total earned)
      await User.findByIdAndUpdate(session.teacher, { 
        $inc: { credits: 50, totalSessions: 1 } 
      }, { session: session_ });
      await User.findByIdAndUpdate(session.learner, { 
        $inc: { credits: 50, totalSessions: 1 } 
      }, { session: session_ });
      
      session.status = 'completed';
      await session.save({ session: session_ });
      
      await checkAndAwardBadges(session.teacher);
      await checkAndAwardBadges(session.learner);
      
      const updatedSession = await Session.findById(session._id)
        .populate('teacher', 'name email')
        .populate('learner', 'name email')
        .populate('skill');
      
      res.json(updatedSession);
    });
  } catch (error) {
    await session_.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    await session_.endSession();
  }
};

const getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id)
      .populate('teacher', 'name email rating bio profileImage')
      .populate('learner', 'name email rating bio profileImage')
      .populate('skill');
    
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }
    
    const isTeacher = session.teacher._id.toString() === req.user._id.toString();
    const isLearner = session.learner._id.toString() === req.user._id.toString();
    
    if (!isTeacher && !isLearner) {
      return res.status(403).json({ message: 'Not authorized to view this session' });
    }
    
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createSession, getSessions, getSessionById, updateSessionStatus, rateSession, acceptSession, rejectSession, cancelSession, completeSession };
