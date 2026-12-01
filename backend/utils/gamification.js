const User = require('../models/User');

const BADGES = {
  FIRST_SESSION: { name: 'First Session', condition: (user) => user.totalSessions >= 1 },
  ACTIVE_LEARNER: { name: 'Active Learner', condition: (user) => user.totalSessions >= 5 },
  EXPERT_TEACHER: { name: 'Expert Teacher', condition: (user) => user.totalSessions >= 10 },
  HIGHLY_RATED: { name: 'Highly Rated', condition: (user) => user.rating >= 4.5 && user.totalRatings >= 5 },
  COMMUNITY_STAR: { name: 'Community Star', condition: (user) => user.totalSessions >= 20 }
};

const checkAndAwardBadges = async (userId) => {
  const user = await User.findById(userId);
  const currentBadges = user.achievements.map(a => a.badge);
  
  const badgesToAward = [];
  for (const [key, badge] of Object.entries(BADGES)) {
    if (!currentBadges.includes(badge.name) && badge.condition(user)) {
      badgesToAward.push(badge.name);
    }
  }
  
  if (badgesToAward.length > 0) {
    await User.findByIdAndUpdate(userId, {
      $push: {
        achievements: badgesToAward.map(badgeName => ({ badge: badgeName }))
      }
    });
    
    const updatedUser = await User.findById(userId);
    return updatedUser;
  }
  
  return user;
};

module.exports = { checkAndAwardBadges, BADGES };
