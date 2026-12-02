require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const Chat = require('./models/Chat');
const Session = require('./models/Session');
const { securityMiddleware, morganLogger } = require('./middleware/security');

const authRoutes = require('./routes/authRoutes');
const skillRoutes = require('./routes/skillRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const userRoutes = require('./routes/userRoutes');
const ratingRoutes = require('./routes/ratingRoutes');
const chatRoutes = require('./routes/chatRoutes');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const server = http.createServer(app);

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://skillswap-musahid.vercel.app',
  'https://graceful-snickerdoodle-9171ec.netlify.app',
  ...(process.env.FRONTEND_URL || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
]);

const corsOptions = {
  origin(origin, callback) {
    callback(null, !origin || allowedOrigins.has(origin));
  },
  credentials: true
};

const io = new Server(server, {
  cors: corsOptions,
  transports: ['websocket', 'polling'],
  pingTimeout: 60000,
  pingInterval: 25000
});

// Connect Database
connectDB();

// Security & Logging Middleware
app.use(securityMiddleware);
app.use(morganLogger);
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/users', userRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'SkillSwap API is running' });
});

// Socket.IO
const onlineUsers = new Map();
const userSessions = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-session', async ({ sessionId, userId }) => {
    try {
      if (!sessionId || !userId) {
        return socket.emit('error', 'Missing sessionId or userId');
      }

      const session = await Session.findById(sessionId);
      if (!session) {
        return socket.emit('error', 'Session not found');
      }
      
      const isParticipant = session.teacher.toString() === userId || session.learner.toString() === userId;
      if (!isParticipant) {
        return socket.emit('error', 'Unauthorized access');
      }
      
      socket.join(sessionId);
      onlineUsers.set(userId, socket.id);
      userSessions.set(socket.id, { userId, sessionId });
      
      socket.to(sessionId).emit('user-online', userId);
      console.log(`User ${userId} joined session ${sessionId}`);
    } catch (error) {
      console.error('Join session error:', error);
      socket.emit('error', 'Failed to join session');
    }
  });

  socket.on('send-message', async ({ sessionId, senderId, message }) => {
    try {
      if (!sessionId || !senderId || !message?.trim()) {
        return socket.emit('error', 'Invalid message data');
      }

      const session = await Session.findById(sessionId);
      if (!session) {
        return socket.emit('error', 'Session not found');
      }
      
      const isParticipant = session.teacher.toString() === senderId || session.learner.toString() === senderId;
      if (!isParticipant) {
        return socket.emit('error', 'Unauthorized to send message');
      }
      
      const chat = await Chat.create({ 
        session: sessionId, 
        sender: senderId, 
        message: message.trim() 
      });
      
      const populatedChat = await Chat.findById(chat._id)
        .populate('sender', 'name profileImage')
        .lean();
      
      io.to(sessionId).emit('receive-message', populatedChat);
      console.log(`Message sent in session ${sessionId}`);
    } catch (error) {
      console.error('Send message error:', error);
      socket.emit('error', 'Failed to send message');
    }
  });

  socket.on('typing', ({ sessionId, userId }) => {
    if (sessionId && userId) {
      socket.to(sessionId).emit('user-typing', userId);
    }
  });

  socket.on('stop-typing', ({ sessionId, userId }) => {
    if (sessionId && userId) {
      socket.to(sessionId).emit('user-stop-typing', userId);
    }
  });

  // WebRTC Signaling Events
  socket.on('call-user', async ({ sessionId, offer, callerId, callerName }) => {
    try {
      if (!sessionId || !offer || !callerId) {
        return socket.emit('error', 'Invalid call data');
      }

      const session = await Session.findById(sessionId);
      if (!session) return socket.emit('error', 'Session not found');
      
      const isParticipant = session.teacher.toString() === callerId || session.learner.toString() === callerId;
      if (!isParticipant) return socket.emit('error', 'Unauthorized to call');
      
      socket.to(sessionId).emit('incoming-call', { offer, callerId, callerName });
    } catch (error) {
      console.error('Call user error:', error);
      socket.emit('error', 'Failed to initiate call');
    }
  });

  socket.on('answer-call', async ({ sessionId, answer, userId }) => {
    try {
      if (!sessionId || !answer || !userId) {
        return socket.emit('error', 'Invalid answer data');
      }

      const session = await Session.findById(sessionId);
      if (!session) return socket.emit('error', 'Session not found');
      
      const isParticipant = session.teacher.toString() === userId || session.learner.toString() === userId;
      if (!isParticipant) return socket.emit('error', 'Unauthorized to answer');
      
      socket.to(sessionId).emit('call-accepted', { answer });
    } catch (error) {
      console.error('Answer call error:', error);
      socket.emit('error', 'Failed to answer call');
    }
  });

  socket.on('ice-candidate', async ({ sessionId, candidate, userId }) => {
    try {
      if (!sessionId || !candidate || !userId) {
        return socket.emit('error', 'Invalid ICE candidate data');
      }

      const session = await Session.findById(sessionId);
      if (!session) return socket.emit('error', 'Session not found');
      
      const isParticipant = session.teacher.toString() === userId || session.learner.toString() === userId;
      if (!isParticipant) return socket.emit('error', 'Unauthorized');
      
      socket.to(sessionId).emit('receive-ice-candidate', { candidate });
    } catch (error) {
      console.error('ICE candidate error:', error);
      socket.emit('error', 'Failed to exchange ICE candidate');
    }
  });

  socket.on('end-call', async ({ sessionId, userId }) => {
    try {
      if (!sessionId || !userId) {
        return socket.emit('error', 'Invalid end call data');
      }

      const session = await Session.findById(sessionId);
      if (!session) return socket.emit('error', 'Session not found');
      
      const isParticipant = session.teacher.toString() === userId || session.learner.toString() === userId;
      if (!isParticipant) return socket.emit('error', 'Unauthorized');
      
      socket.to(sessionId).emit('call-ended');
    } catch (error) {
      console.error('End call error:', error);
      socket.emit('error', 'Failed to end call');
    }
  });

  socket.on('disconnect', () => {
    const userSession = userSessions.get(socket.id);
    if (userSession) {
      const { userId, sessionId } = userSession;
      onlineUsers.delete(userId);
      userSessions.delete(socket.id);
      if (sessionId) {
        socket.to(sessionId).emit('user-offline', userId);
      }
    }
    console.log('User disconnected:', socket.id);
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
