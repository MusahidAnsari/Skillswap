import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';
import useAuthStore from '../store/authStore';
import { sessionAPI } from '../services/api';
import API from '../services/api';
import { Send, Loader2, AlertCircle } from 'lucide-react';

export default function Chat() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [typing, setTyping] = useState(false);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useSocket();
  const { user, isAuthenticated } = useAuthStore();
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
  }, [isAuthenticated, navigate]);

  const fetchSession = useCallback(async () => {
    if (!sessionId || !isAuthenticated) return;
    
    try {
      setLoading(true);
      const { data } = await sessionAPI.getById(sessionId);
      if (mountedRef.current) {
        setSession(data);
        setError(null);
      }
    } catch (error) {
      console.error('Failed to fetch session:', error);
      if (mountedRef.current) {
        setError('Failed to load session');
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [sessionId, isAuthenticated]);

  const fetchMessages = useCallback(async () => {
    if (!sessionId || !isAuthenticated) return;
    
    try {
      const { data } = await API.get(`/chat/session/${sessionId}`);
      if (mountedRef.current) {
        setMessages(data);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  }, [sessionId, isAuthenticated]);

  useEffect(() => {
    mountedRef.current = true;
    fetchSession();
    fetchMessages();
    
    return () => {
      mountedRef.current = false;
    };
  }, [fetchSession, fetchMessages]);

  useEffect(() => {
    if (socket && sessionId && user && session) {
      const handleReceiveMessage = (message) => {
        if (mountedRef.current) {
          setMessages((prev) => [...prev, message]);
        }
      };

      const handleUserTyping = () => {
        if (mountedRef.current) {
          setTyping(true);
        }
      };

      const handleUserStopTyping = () => {
        if (mountedRef.current) {
          setTyping(false);
        }
      };

      const handleError = (errorMsg) => {
        console.error('Socket error:', errorMsg);
        if (mountedRef.current) {
          setError(errorMsg);
        }
      };

      socket.emit('join-session', { sessionId, userId: user._id });
      socket.on('receive-message', handleReceiveMessage);
      socket.on('user-typing', handleUserTyping);
      socket.on('user-stop-typing', handleUserStopTyping);
      socket.on('error', handleError);

      return () => {
        socket.off('receive-message', handleReceiveMessage);
        socket.off('user-typing', handleUserTyping);
        socket.off('user-stop-typing', handleUserStopTyping);
        socket.off('error', handleError);
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }
      };
    }
  }, [socket, sessionId, user, session]);

  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = useCallback((e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket || !user) return;

    socket.emit('send-message', {
      sessionId,
      senderId: user._id,
      message: newMessage.trim()
    });

    setNewMessage('');
    socket.emit('stop-typing', { sessionId, userId: user._id });
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  }, [newMessage, socket, sessionId, user]);

  const handleTyping = useCallback((e) => {
    const value = e.target.value;
    setNewMessage(value);
    
    if (!socket || !user) return;
    
    socket.emit('typing', { sessionId, userId: user._id });
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop-typing', { sessionId, userId: user._id });
    }, 1000);
  }, [socket, sessionId, user]);

  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <p className="text-gray-600 dark:text-gray-400">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </div>
  );

  if (!session) return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-spin" />
    </div>
  );

  const otherUser = user?._id === session.teacher?._id ? session.learner : session.teacher;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="bg-blue-600 dark:bg-blue-700 text-white p-4">
            <h2 className="text-xl font-semibold">Chat with {otherUser?.name || 'User'}</h2>
            <p className="text-sm text-blue-100">{session.skill?.title || 'Session'}</p>
          </div>

          <div className="h-96 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 dark:text-gray-400">No messages yet. Start the conversation!</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`flex ${msg.sender?._id === user?._id ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.sender?._id === user?._id
                        ? 'bg-blue-600 dark:bg-blue-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <p className="text-sm font-medium">{msg.sender?.name || 'User'}</p>
                    <p className="break-words">{msg.message}</p>
                    <p className="text-xs opacity-75 mt-1">
                      {new Date(msg.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            )}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">typing...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="border-t border-gray-200 dark:border-gray-700 p-4 flex gap-2 bg-white dark:bg-gray-800">
            <input
              type="text"
              value={newMessage}
              onChange={handleTyping}
              placeholder="Type a message..."
              disabled={!socket}
              className="flex-1 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || !socket}
              className="flex items-center px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
