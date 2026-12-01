import { useState, useEffect } from 'react';
import useSkillStore from '../store/skillStore';
import useAuthStore from '../store/authStore';
import BookSessionModal from '../components/BookSessionModal';
import AIAssistant from '../components/AIAssistant';
import { Search, Filter, Plus, X, Edit2, Trash2, BookOpen, Loader2 } from 'lucide-react';

const Skills = () => {
  const { skills, loading, filters, fetchSkills, setFilters, addSkill, updateSkill, deleteSkill } = useSkillStore();
  const user = useAuthStore((state) => state.user);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [bookingSkill, setBookingSkill] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    level: 'Beginner',
    type: 'offer'
  });

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSkill) {
        await updateSkill(editingSkill._id, formData);
      } else {
        await addSkill(formData);
      }
      setShowForm(false);
      setEditingSkill(null);
      setFormData({ title: '', category: '', description: '', level: 'Beginner', type: 'offer' });
    } catch (error) {
      console.error('Failed to save skill:', error);
    }
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({
      title: skill.title,
      category: skill.category,
      description: skill.description,
      level: skill.level,
      type: 'offer'
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this skill?')) {
      try {
        await deleteSkill(id);
      } catch (error) {
        console.error('Failed to delete skill:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100">Skills Marketplace</h1>
          {user && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center px-6 py-2.5 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium shadow-sm"
            >
              {showForm ? <><X className="w-4 h-4 mr-2" /> Cancel</> : <><Plus className="w-4 h-4 mr-2" /> Add Skill</>}
            </button>
          )}
        </div>

        {!user && (
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 p-4 rounded-lg mb-6">
            <p className="text-center">
              <strong>Welcome to SkillSwap!</strong> Browse skills below. 
              <a href="/login" className="underline hover:text-blue-800 dark:hover:text-blue-200">Login</a> or 
              <a href="/register" className="underline hover:text-blue-800 dark:hover:text-blue-200"> Register</a> to book sessions and add your own skills.
            </p>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills..."
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                value={filters.search}
                onChange={(e) => setFilters({ search: e.target.value })}
              />
            </div>
            <select
              className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
              value={filters.category}
              onChange={(e) => setFilters({ category: e.target.value })}
            >
              <option value="">All Categories</option>
              <option value="Programming">Programming</option>
              <option value="Design">Design</option>
              <option value="Music">Music</option>
              <option value="Language">Language</option>
              <option value="Business">Business</option>
            </select>
            <select
              className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
              value={filters.level}
              onChange={(e) => setFilters({ level: e.target.value })}
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {showForm && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">{editingSkill ? 'Edit Skill' : 'Add New Skill'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Skill Title"
                  required
                  className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Category"
                  required
                  className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <textarea
                placeholder="Description"
                required
                rows="4"
                className="w-full px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <AIAssistant
                context="skill"
                placeholder="e.g., Help me describe my React teaching experience"
                onSuggestion={(text) => setFormData({ ...formData, description: text })}
              />
              <div className="grid md:grid-cols-2 gap-4">
                <select
                  className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <select
                  className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="offer">I Can Teach</option>
                  <option value="want">I Want to Learn</option>
                </select>
              </div>
              <button type="submit" className="px-6 py-2.5 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 font-medium shadow-sm">
                {editingSkill ? 'Update Skill' : 'Add Skill'}
              </button>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-3 flex justify-center py-12">
              <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
            </div>
          ) : skills.length > 0 ? (
            skills.map((skill) => (
              <div key={skill._id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{skill.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{skill.category}</p>
                <p className="text-gray-700 dark:text-gray-300 mb-3 text-sm">{skill.description}</p>
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-lg text-sm font-medium">{skill.level}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">by {skill.createdBy?.name}</span>
                </div>
                {user?._id?.toString() === skill.createdBy?._id?.toString() ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(skill)}
                      className="flex-1 flex items-center justify-center px-3 py-2 bg-yellow-500 dark:bg-yellow-600 text-white rounded-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 text-sm font-medium"
                    >
                      <Edit2 className="w-4 h-4 mr-1" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(skill._id)}
                      className="flex-1 flex items-center justify-center px-3 py-2 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4 mr-1" /> Delete
                    </button>
                  </div>
                ) : user ? (
                  <button
                    onClick={() => setBookingSkill(skill)}
                    className="w-full flex items-center justify-center px-3 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 font-medium"
                  >
                    <BookOpen className="w-4 h-4 mr-2" /> Book Session
                  </button>
                ) : (
                  <button
                    onClick={() => window.location.href = '/login'}
                    className="w-full flex items-center justify-center px-3 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium"
                  >
                    <BookOpen className="w-4 h-4 mr-2" /> Login to Book
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400 text-lg">No skills found</p>
            </div>
          )}
        </div>

        {bookingSkill && (
          <BookSessionModal
            skill={bookingSkill}
            onClose={() => setBookingSkill(null)}
            onSuccess={() => alert('Session booked successfully!')}
          />
        )}
      </div>
    </div>
  );
};

export default Skills;
