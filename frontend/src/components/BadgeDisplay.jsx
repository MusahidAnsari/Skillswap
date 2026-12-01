export default function BadgeDisplay({ achievements }) {
  const badgeIcons = {
    'First Session': '🎯',
    'Active Learner': '🔥',
    'Active Mentor': '🔥',
    'Expert Teacher': '👨‍🏫',
    'Highly Rated': '🥇',
    'Top Rated': '🥇',
    'Community Star': '👑',
    'Skill Master': '👑'
  };

  if (!achievements || achievements.length === 0) {
    return <p className="text-gray-500 text-sm">No badges yet</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {achievements.map((achievement, idx) => (
        <div
          key={idx}
          className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-md"
        >
          <span className="text-lg">{badgeIcons[achievement.badge] || '🏆'}</span>
          <span>{achievement.badge}</span>
        </div>
      ))}
    </div>
  );
}
