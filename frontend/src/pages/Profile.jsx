import { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import BadgeDisplay from '../components/BadgeDisplay';
import ReviewsSection from '../components/ReviewsSection';
import AIAssistant from '../components/AIAssistant';
import { Edit2, X, Upload, Coins, Star, Calendar, BookOpen, Loader2 } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ bio: '', profileImage: '' });
  const [uploading, setUploading] = useState(false);
  const { setUser } = useAuthStore();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await userAPI.getMyProfile();
      setProfile(data);
      setFormData({ bio: data.bio || '', profileImage: data.profileImage || '' });
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await userAPI.updateMyProfile(formData);
      setProfile(data);
      setUser(data);
      setEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      const { data } = await userAPI.uploadImage(formData);
      setFormData(prev => ({ ...prev, profileImage: data.url }));
      
      const { data: updatedProfile } = await userAPI.updateMyProfile({ profileImage: data.url });
      setProfile(updatedProfile);
      setUser(updatedProfile);
    } catch (error) {
      console.error('Failed to upload image:', error);
    } finally {
      setUploading(false);
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              {profile.profileImage ? (
                <img src={profile.profileImage} alt={profile.name} className="w-20 h-20 rounded-full object-cover" />
              ) : (
                <div className="w-20 h-20 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-semibold">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">{profile.name}</h1>
                <p className="text-gray-600 dark:text-gray-400">{profile.email}</p>
              </div>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium shadow-sm"
            >
              {editing ? <><X className="w-4 h-4 mr-2" /> Cancel</> : <><Edit2 className="w-4 h-4 mr-2" /> Edit Profile</>}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Image</label>
                <div className="flex items-center gap-2">
                  <label className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 cursor-pointer font-medium">
                    <Upload className="w-4 h-4 mr-2" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                <AIAssistant
                  context="profile"
                  placeholder="e.g., Help me write a React tutor bio"
                  onSuggestion={(text) => setFormData({ ...formData, bio: text })}
                />
                <textarea
                  className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                  rows="4"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Image URL</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.profileImage}
                  onChange={(e) => setFormData({ ...formData, profileImage: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <button type="submit" className="px-6 py-2.5 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 font-medium shadow-sm">
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Bio</h3>
                <p className="text-gray-700 dark:text-gray-300">{profile.bio || 'No bio added yet'}</p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Coins className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Credits</p>
                  </div>
                  <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400">{profile.credits}</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Rating</p>
                  </div>
                  <p className="text-2xl font-semibold text-green-600 dark:text-green-400">{profile.rating.toFixed(1)}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{profile.totalRatings} reviews</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sessions</p>
                  </div>
                  <p className="text-2xl font-semibold text-purple-600 dark:text-purple-400">{profile.totalSessions}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">🏆 Achievements</h3>
                <BadgeDisplay achievements={profile.achievements} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Skills I Offer ({profile.skillsOffered?.length || 0})</h3>
                <div className="space-y-2">
                  {profile.skillsOffered?.map((skill) => (
                    <div key={skill._id} className="border-l-4 border-blue-500 dark:border-blue-400 pl-3 py-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{skill.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{skill.category}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Skills I Want ({profile.skillsWanted?.length || 0})</h3>
                <div className="space-y-2">
                  {profile.skillsWanted?.map((skill) => (
                    <div key={skill._id} className="border-l-4 border-green-500 dark:border-green-400 pl-3 py-2 bg-green-50 dark:bg-green-900/20 rounded">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{skill.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{skill.category}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">⭐ Reviews</h3>
                <ReviewsSection userId={profile._id} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
