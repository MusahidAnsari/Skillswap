const Chat = require('../models/Chat');
const Session = require('../models/Session');

exports.getSessionMessages = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await Session.findById(sessionId);
    
    if (!session) return res.status(404).json({ message: 'Session not found' });
    
    const isParticipant = session.teacher.toString() === req.user.id || session.learner.toString() === req.user.id;
    if (!isParticipant) return res.status(403).json({ message: 'Not authorized' });
    
    const messages = await Chat.find({ session: sessionId })
      .populate('sender', 'name profileImage')
      .sort('createdAt');
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { sessionId } = req.params;
    await Chat.updateMany(
      { session: sessionId, sender: { $ne: req.user.id }, read: false },
      { read: true }
    );
    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
