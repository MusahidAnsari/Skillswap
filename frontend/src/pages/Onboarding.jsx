import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import useAuthStore from '../store/authStore';
import { UserPlus, Calendar, BookOpen, GraduationCap, Plus, X } from 'lucide-react';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [bio, setBio] = useState('');
  const [availability, setAvailability] = useState('Flexible');
  const [languages, setLanguages] = useState(['English']);
  const [skillsToLearn, setSkillsToLearn] = useState([{ title: '', category: '', level: 'Beginner' }]);
  const [skillsToTeach, setSkillsToTeach] = useState([{ title: '', category: '', level: 'Intermediate' }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  const categories = ['Programming', 'Design', 'Business', 'Marketing', 'Music', 'Language', 'Fitness', 'Cooking', 'Photography', 'Writing', 'Other'];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible', 'Anytime'];
  const languageOptions = ['English', 'Hindi', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Arabic', 'Portuguese', 'Russian', 'Other'];

  const addSkillToLearn = () => {
    setSkillsToLearn([...skillsToLearn, { title: '', category: '', level: 'Beginner' }]);
  };

  const removeSkillToLearn = (index) => {
    setSkillsToLearn(skillsToLearn.filter((_, i) => i !== index));
  };

  const addSkillToTeach = () => {
    setSkillsToTeach([...skillsToTeach, { title: '', category: '', level: 'Intermediate' }]);
  };

  const removeSkillToTeach = (index) => {
    setSkillsToTeach(skillsToTeach.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    try {
      const { data } = await API.post('/auth/complete-onboarding', {
        dateOfBirth,
        bio,
        availability,
        languages,
        skillsToLearn: skillsToLearn.filter(s => s.title && s.category),
        skillsToTeach: skillsToTeach.filter(s => s.title && s.category)
      });
      
      setUser(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-gray-100 mb-2">
            Complete Your Profile
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Tell us about yourself to get started
          </p>

          {/* Progress Steps */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-2">
              <div className={`flex items-center ${step >= 1 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 dark:bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>1</div>
                <span className="ml-2 text-sm font-medium hidden sm:inline">Basic</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
              <div className={`flex items-center ${step >= 2 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 dark:bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>2</div>
                <span className="ml-2 text-sm font-medium hidden sm:inline">About</span>
              </div>
              <div className="w-8 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
              <div className={`flex items-center ${step >= 3 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 dark:bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>3</div>
                <span className="ml-2 text-sm font-medium hidden sm:inline">Skills</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Step 1: Date of Birth */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  Date of Birth
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!dateOfBirth}
                className="w-full bg-blue-600 dark:bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 font-medium"
              >
                Next: About You
              </button>
            </div>
          )}

          {/* Step 2: About You */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <UserPlus className="w-4 h-4 mr-2" />
                  About Me (2-3 sentences)
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself, your interests, and what you're passionate about..."
                />
              </div>

              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  When are you available?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {availabilityOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setAvailability(option)}
                      className={`px-4 py-3 rounded-lg border-2 font-medium transition-colors ${
                        availability === option
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Languages you're comfortable with
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {languageOptions.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        if (languages.includes(lang)) {
                          setLanguages(languages.filter(l => l !== lang));
                        } else {
                          setLanguages([...languages, lang]);
                        }
                      }}
                      className={`px-3 py-2 rounded-lg border-2 text-sm font-medium transition-colors ${
                        languages.includes(lang)
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Select all languages you can teach or learn in
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!bio || languages.length === 0}
                  className="flex-1 bg-blue-600 dark:bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400 font-medium"
                >
                  Next: Add Skills
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Skills */}
          {step === 3 && (
            <div className="space-y-6">
              {/* Skills to Learn */}
              <div>
                <label className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  <BookOpen className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
                  Skills I Want to Learn
                </label>
                {skillsToLearn.map((skill, index) => (
                  <div key={index} className="flex gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="Skill name (e.g., React, Guitar)"
                      className="flex-1 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-100"
                      value={skill.title}
                      onChange={(e) => {
                        const updated = [...skillsToLearn];
                        updated[index].title = e.target.value;
                        setSkillsToLearn(updated);
                      }}
                    />
                    <select
                      className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100"
                      value={skill.category}
                      onChange={(e) => {
                        const updated = [...skillsToLearn];
                        updated[index].category = e.target.value;
                        setSkillsToLearn(updated);
                      }}
                    >
                      <option value="">Category</option>
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    {skillsToLearn.length > 1 && (
                      <button onClick={() => removeSkillToLearn(index)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg">
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={addSkillToLearn} className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium">
                  <Plus className="w-4 h-4 mr-1" /> Add Another Skill
                </button>
              </div>

              {/* Skills to Teach */}
              <div>
                <label className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  <GraduationCap className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
                  Skills I Can Teach
                </label>
                {skillsToTeach.map((skill, index) => (
                  <div key={index} className="flex gap-2 mb-3">
                    <input
                      type="text"
                      placeholder="Skill name (e.g., Python, Photography)"
                      className="flex-1 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-gray-100"
                      value={skill.title}
                      onChange={(e) => {
                        const updated = [...skillsToTeach];
                        updated[index].title = e.target.value;
                        setSkillsToTeach(updated);
                      }}
                    />
                    <select
                      className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100"
                      value={skill.category}
                      onChange={(e) => {
                        const updated = [...skillsToTeach];
                        updated[index].category = e.target.value;
                        setSkillsToTeach(updated);
                      }}
                    >
                      <option value="">Category</option>
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <select
                      className="px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-gray-100"
                      value={skill.level}
                      onChange={(e) => {
                        const updated = [...skillsToTeach];
                        updated[index].level = e.target.value;
                        setSkillsToTeach(updated);
                      }}
                    >
                      {levels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
                    </select>
                    {skillsToTeach.length > 1 && (
                      <button onClick={() => removeSkillToTeach(index)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg">
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={addSkillToTeach} className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium">
                  <Plus className="w-4 h-4 mr-1" /> Add Another Skill
                </button>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 bg-blue-600 dark:bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400 font-medium"
                >
                  {loading ? 'Completing...' : 'Complete Setup'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
