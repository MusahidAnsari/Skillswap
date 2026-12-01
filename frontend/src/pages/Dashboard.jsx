import { useEffect, useState } from 'react';
import { userAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import { Link, useNavigate } from 'react-router-dom';
import { Coins, Star, Calendar, BookOpen, ArrowRight, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await userAPI.getMyProfile();
        setUser(data);
        
        // Redirect to onboarding if not completed
        if (!data.onboardingCompleted) {
          navigate('/onboarding');
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [setUser, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-6">
          <div className="flex items-center gap-4 mb-6">
            {user?.profileImage ? (
              <img src={user.profileImage} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
            ) : (
              <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">Welcome, {user?.name}!</h1>
              <p className="text-gray-600 dark:text-gray-400">{user?.bio || 'No bio yet'}</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Coins className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Credits</p>
              </div>
              <p className="text-3xl font-semibold text-blue-600 dark:text-blue-400">{user?.credits || 0}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-green-600 dark:text-green-400" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Rating</p>
              </div>
              <p className="text-3xl font-semibold text-green-600 dark:text-green-400">{user?.rating?.toFixed(1) || '0.0'}</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <p className="text-sm text-gray-600 dark:text-gray-400">Sessions</p>
              </div>
              <p className="text-3xl font-semibold text-purple-600 dark:text-purple-400">{user?.totalSessions || 0}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Link to="/skills" className="flex items-center px-6 py-2.5 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium shadow-sm">
              <BookOpen className="w-4 h-4 mr-2" />
              Browse Skills
            </Link>
            <Link to="/profile" className="px-6 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium">
              Edit Profile
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Skills I Offer ({user?.skillsOffered?.length || 0})</h2>
            {user?.skillsOffered?.length > 0 ? (
              <ul className="space-y-3">
                {user.skillsOffered.map((skill) => (
                  <li key={skill._id} className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{skill.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{skill.category} • {skill.level}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">No skills added yet</p>
                <Link to="/skills" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
                  Add your first skill <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Skills I Want ({user?.skillsWanted?.length || 0})</h2>
            {user?.skillsWanted?.length > 0 ? (
              <ul className="space-y-3">
                {user.skillsWanted.map((skill) => (
                  <li key={skill._id} className="border-l-4 border-green-500 dark:border-green-400 pl-4 py-3 bg-green-50 dark:bg-green-900/20 rounded">
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{skill.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{skill.category} • {skill.level}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">No skills added yet</p>
                <Link to="/skills" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
                  Add skills you want to learn <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
