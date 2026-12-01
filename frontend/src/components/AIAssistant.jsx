import { useState } from 'react';
import useAuthStore from '../store/authStore';
import API from '../services/api';
import { Sparkles, X } from 'lucide-react';

export default function AIAssistant({ context, onSuggestion, placeholder }) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const { isAuthenticated } = useAuthStore();

  const handleAskAI = async () => {
    if (!prompt.trim() || !isAuthenticated) return;
    
    setLoading(true);
    try {
      const { data } = await API.post('/ai/chat', {
        message: prompt,
        context
      });
      
      onSuggestion(data.response);
      setPrompt('');
      setShowInput(false);
    } catch (error) {
      console.error('AI request failed:', error);
      const errorMsg = error.response?.data?.message || 'AI service unavailable';
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="mb-4">
      {!showInput ? (
        <button
          type="button"
          onClick={() => setShowInput(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 font-medium"
        >
          <Sparkles className="w-4 h-4" /> Ask AI for Help
        </button>
      ) : (
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAskAI()}
            placeholder={placeholder}
            className="flex-1 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            disabled={loading}
          />
          <button
            type="button"
            onClick={handleAskAI}
            disabled={loading || !prompt.trim()}
            className="px-4 py-2 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 disabled:opacity-50 font-medium"
          >
            {loading ? '...' : 'Generate'}
          </button>
          <button
            type="button"
            onClick={() => setShowInput(false)}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
