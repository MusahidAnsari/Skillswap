import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { sessionAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import RatingModal from '../components/RatingModal';
import { Video, MessageCircle, Check, X, Calendar, Clock, Coins, User, Star, Loader2 } from 'lucide-react';

const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingSession, setRatingSession] = useState(null);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const { data } = await sessionAPI.getAll();
      setSessions(data);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (id) => {
    try {
      await sessionAPI.accept(id);
      fetchSessions();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to accept session');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Reject this session?')) {
      try {
        await sessionAPI.reject(id);
        fetchSessions();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to reject session');
      }
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Cancel this session?')) {
      try {
        await sessionAPI.cancel(id);
        fetchSessions();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to cancel session');
      }
    }
  };

  const handleComplete = async (id) => {
    if (window.confirm('Mark this session as completed?')) {
      try {
        await sessionAPI.complete(id);
        fetchSessions();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to complete session');
      }
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-300',
      accepted: 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
      completed: 'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
      rejected: 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300',
      cancelled: 'bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300'
    };
    return (
      <span className={`px-3 py-1 rounded-lg text-sm font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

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
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-6">My Sessions</h1>

        {sessions.length > 0 ? (
          <div className="space-y-4">
            {sessions.map((session) => {
              const isTeacher = user?._id === session.teacher?._id?.toString();
              const isLearner = user?._id === session.learner?._id?.toString();

              return (
                <div key={session._id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">{session.skill?.title}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <User className="w-4 h-4 mr-2" />
                          <span><strong>Teacher:</strong> {session.teacher?.name}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <User className="w-4 h-4 mr-2" />
                          <span><strong>Learner:</strong> {session.learner?.name}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{new Date(session.scheduledTime).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>{session.duration} minutes</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-400">
                          <Coins className="w-4 h-4 mr-2" />
                          <span>{session.creditCost} credits</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(session.status)}
                      {isTeacher && <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">You are teaching</p>}
                      {isLearner && <p className="text-sm text-green-600 dark:text-green-400 mt-2">You are learning</p>}
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {(session.status === 'accepted' || session.status === 'completed') && (
                      <>
                        <button
                          onClick={() => navigate(`/video/${session._id}`)}
                          className="flex items-center px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 font-medium"
                        >
                          <Video className="w-4 h-4 mr-2" /> Video Call
                        </button>
                        <button
                          onClick={() => navigate(`/chat/${session._id}`)}
                          className="flex items-center px-4 py-2 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 font-medium"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" /> Chat
                        </button>
                      </>
                    )}

                    {isTeacher && session.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAccept(session._id)}
                          className="flex items-center px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 font-medium"
                        >
                          <Check className="w-4 h-4 mr-2" /> Accept
                        </button>
                        <button
                          onClick={() => handleReject(session._id)}
                          className="flex items-center px-4 py-2 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 font-medium"
                        >
                          <X className="w-4 h-4 mr-2" /> Reject
                        </button>
                      </>
                    )}

                    {isTeacher && session.status === 'accepted' && (
                      <button
                        onClick={() => handleComplete(session._id)}
                        className="flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium"
                      >
                        <Check className="w-4 h-4 mr-2" /> Mark as Completed
                      </button>
                    )}

                    {(session.status === 'pending' || session.status === 'accepted') && (
                      <button
                        onClick={() => handleCancel(session._id)}
                        className="flex items-center px-4 py-2 bg-gray-600 dark:bg-gray-500 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 font-medium"
                      >
                        <X className="w-4 h-4 mr-2" /> Cancel
                      </button>
                    )}

                    {isLearner && session.status === 'completed' && !session.isRated && (
                      <button
                        onClick={() => setRatingSession(session)}
                        className="flex items-center px-4 py-2 bg-yellow-500 dark:bg-yellow-600 text-white rounded-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 font-medium"
                      >
                        <Star className="w-4 h-4 mr-2" /> Rate Now
                      </button>
                    )}

                    {session.status === 'completed' && session.isRated && (
                      <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                        <Star className="w-4 h-4 text-yellow-500 dark:text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{session.rating}</span>
                        {session.feedback && <span className="text-sm text-gray-600 dark:text-gray-400">- {session.feedback}</span>}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 p-12 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 text-center">
            <Calendar className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">No sessions yet</p>
            <p className="text-gray-400 dark:text-gray-500">Book a session from the Skills Marketplace</p>
          </div>
        )}

        {ratingSession && (
          <RatingModal
            session={ratingSession}
            onClose={() => setRatingSession(null)}
            onSuccess={fetchSessions}
          />
        )}
      </div>
    </div>
  );
};

export default Sessions;
