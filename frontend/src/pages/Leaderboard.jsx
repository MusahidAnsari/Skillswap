import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import BadgeDisplay from '../components/BadgeDisplay';
import { Trophy, Star, Calendar, Loader2 } from 'lucide-react';

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/users/leaderboard/top');
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-10 h-10 text-yellow-500" />
            <h1 className="text-4xl font-semibold text-gray-900 dark:text-gray-100">Leaderboard</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Top performers in the SkillSwap community</p>
        </div>

        <div className="space-y-4">
          {users.map((user, index) => (
            <div
              key={user._id}
              onClick={() => navigate(`/profile/${user._id}`)}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl font-semibold text-gray-300 dark:text-gray-600 w-12 text-center">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </div>

                {user.profileImage ? (
                  <img src={user.profileImage} alt="" className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-blue-600 dark:bg-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                    {user.name[0]}
                  </div>
                )}

                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{user.name}</h3>
                  <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" /> {user.rating.toFixed(1)} ({user.totalRatings} reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" /> {user.totalSessions} sessions
                    </span>
                  </div>
                  <div className="mt-2">
                    <BadgeDisplay achievements={user.achievements} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
