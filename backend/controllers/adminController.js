const User = require('../models/User');
const Session = require('../models/Session');
const Skill = require('../models/Skill');

exports.getAnalytics = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Total users
    const totalUsers = await User.countDocuments();

    // Active users today
    const activeToday = await User.countDocuments({
      lastActive: { $gte: today }
    });

    // Total sessions
    const totalSessions = await Session.countDocuments();

    // Completed sessions
    const completedSessions = await Session.countDocuments({
      status: 'completed'
    });

    // Top skills aggregation
    const topSkills = await Skill.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $project: { skill: '$_id', count: 1, _id: 0 } }
    ]);

    // Revenue calculation (assuming 1 credit = $1)
    const revenueData = await Session.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, totalCredits: { $sum: '$creditsUsed' } } }
    ]);

    const totalRevenue = revenueData[0]?.totalCredits || 0;

    // Top mentors
    const topMentors = await Session.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: '$teacher', sessionCount: { $sum: 1 } } },
      { $sort: { sessionCount: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'teacher' } },
      { $project: { name: { $arrayElemAt: ['$teacher.name', 0] }, sessionCount: 1 } }
    ]);

    res.json({
      totalUsers,
      activeToday,
      totalSessions,
      completedSessions,
      totalRevenue,
      topSkills,
      topMentors
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};