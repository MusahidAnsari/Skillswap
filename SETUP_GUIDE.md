# SkillSwap - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Application](#running-the-application)
5. [Features Overview](#features-overview)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local MongoDB - [Download](https://www.mongodb.com/try/download/community)
  - MongoDB Atlas (Cloud) - [Sign Up](https://www.mongodb.com/cloud/atlas/register)
- **Git** (optional) - [Download](https://git-scm.com/)

---

## Installation

### Step 1: Install Dependencies

#### Backend Setup
```bash
cd backend
npm install
```

#### Frontend Setup
```bash
cd frontend
npm install
```

---

## Configuration

### Backend Configuration

1. **Create Environment File**
   ```bash
   cd backend
   copy .env.example .env
   ```

2. **Edit `.env` file** with your configuration:

   **For Local MongoDB:**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/skillswap
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

   **For MongoDB Atlas (Cloud):**
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/skillswap?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

   **Optional - Add Cloudinary for Image Uploads:**
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

   **Optional - Add AI Features (Groq/OpenAI):**
   ```env
   GROQ_API_KEY=your_groq_api_key
   # OR
   OPENAI_API_KEY=your_openai_api_key
   ```

### Frontend Configuration

The frontend is pre-configured to connect to `http://localhost:5000/api`. If you need to change this:

1. Open `frontend/src/services/api.js`
2. Update the `baseURL` in the axios configuration

---

## Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend will run on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend will run on: `http://localhost:5173`

### Option 2: Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

---

## Features Overview

### 🔐 Authentication System
- User registration with email/password
- JWT-based authentication
- Protected routes
- Automatic token management

### 💳 Credit System
- New users start with 5 credits
- Earn credits by teaching
- Spend credits to learn
- Real-time credit updates

### 📚 Skills Marketplace
- Browse available skills
- Filter by category, level, search
- Create and manage your skills
- View skill details and teacher profiles

### 📅 Session Management
- Book sessions with teachers
- Accept/reject session requests
- Real-time session status updates
- Session history tracking

### 💬 Real-time Chat
- Socket.IO powered messaging
- Typing indicators
- Message history
- Session-based chat rooms

### 📹 Video Calling
- WebRTC peer-to-peer video calls
- Screen sharing capability
- Audio/video controls
- Call quality indicators

### ⭐ Rating System
- Rate completed sessions
- Leave feedback for teachers
- View teacher ratings
- Rating-based leaderboard

### 🏆 Gamification
- Achievement badges
- Leaderboard rankings
- Progress tracking
- Milestone rewards

### 🎨 UI Features
- Dark/Light mode toggle
- Responsive design (mobile, tablet, desktop)
- Clean, minimal interface
- Smooth transitions
- Loading states

### 🤖 AI Assistant (Optional)
- Skill description suggestions
- Profile bio writing
- Context-aware help
- Floating AI assistant

---

## API Endpoints Reference

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
GET    /api/auth/profile     - Get current user profile
```

### Users
```
GET    /api/users/me         - Get my profile
PUT    /api/users/me         - Update my profile
POST   /api/users/upload     - Upload profile image
GET    /api/users/:id        - Get user by ID
GET    /api/users/leaderboard/top - Get top users
```

### Skills
```
POST   /api/skills           - Create new skill
GET    /api/skills           - Get all skills (with filters)
GET    /api/skills/:id       - Get skill by ID
PUT    /api/skills/:id       - Update skill
DELETE /api/skills/:id       - Delete skill
```

### Sessions
```
POST   /api/sessions         - Create session booking
GET    /api/sessions         - Get all my sessions
GET    /api/sessions/:id     - Get session by ID
PUT    /api/sessions/:id/accept   - Accept session
PUT    /api/sessions/:id/reject   - Reject session
PUT    /api/sessions/:id/cancel   - Cancel session
PUT    /api/sessions/:id/complete - Mark as completed
PUT    /api/sessions/:id/rate     - Rate session
```

### Chat
```
GET    /api/chat/session/:sessionId - Get chat history
```

### AI (Optional)
```
POST   /api/ai/suggest       - Get AI suggestions
```

---

## User Flows

### 1. New User Registration Flow
1. Visit `http://localhost:5173`
2. Click "Get Started Free" or "Sign Up"
3. Fill registration form (name, email, password)
4. Auto-login and redirect to dashboard
5. See welcome message with 5 starting credits

### 2. Adding Skills
1. Navigate to "Skills" page
2. Click "Add Skill" button
3. Fill form (title, category, description, level)
4. Submit to create skill
5. Skill appears in marketplace

### 3. Booking a Session
1. Browse skills marketplace
2. Click "Book Session" on desired skill
3. Fill booking form:
   - Select date and time
   - Choose duration
   - Set credit amount
4. Submit booking request
5. Wait for teacher acceptance

### 4. Teaching Flow
1. Receive session request (pending status)
2. Go to "Sessions" page
3. Review session details
4. Click "Accept" or "Reject"
5. If accepted:
   - Credits deducted from learner
   - Session status → "accepted"
6. Join video call or chat
7. Conduct session
8. Click "Mark as Completed"
9. Credits transferred to teacher
10. Wait for learner rating

### 5. Learning Flow
1. Book session (see flow #3)
2. Wait for teacher acceptance
3. Once accepted → Join video call or chat
4. Complete session
5. Click "Rate Now"
6. Submit rating (1-5 stars) and feedback
7. Teacher's rating updated

---

## Troubleshooting

### Backend Issues

**Problem: MongoDB Connection Failed**
```
Solution:
1. Check if MongoDB is running (local)
2. Verify MONGO_URI in .env file
3. Check network connection (Atlas)
4. Whitelist your IP in Atlas
```

**Problem: Port 5000 Already in Use**
```
Solution:
1. Change PORT in .env file
2. Update frontend API baseURL
3. Or kill process using port 5000
```

**Problem: JWT Token Invalid**
```
Solution:
1. Clear localStorage in browser
2. Re-login
3. Check JWT_SECRET in .env
```

### Frontend Issues

**Problem: Cannot Connect to Backend**
```
Solution:
1. Ensure backend is running
2. Check API baseURL in services/api.js
3. Verify CORS settings in backend
```

**Problem: Dark Mode Not Working**
```
Solution:
1. Clear browser cache
2. Check localStorage for 'theme' key
3. Verify ThemeContext is wrapping App
```

**Problem: Socket.IO Not Connecting**
```
Solution:
1. Check backend Socket.IO configuration
2. Verify user is authenticated
3. Check browser console for errors
```

### Common Issues

**Problem: Images Not Uploading**
```
Solution:
1. Check Cloudinary credentials in .env
2. Verify file size (max 10MB)
3. Check network connection
```

**Problem: Video Call Not Working**
```
Solution:
1. Allow camera/microphone permissions
2. Check WebRTC compatibility
3. Verify both users are in same session
4. Check network/firewall settings
```

---

## Development Tips

### Hot Reload
- Backend: Uses `nodemon` for auto-restart
- Frontend: Uses Vite HMR for instant updates

### Debugging
- Backend logs: Check console output
- Frontend: Use React DevTools
- Network: Use browser DevTools Network tab

### Database Management
- Use MongoDB Compass for GUI
- Or use `mongosh` CLI

### Testing API
- Use Postman or Thunder Client
- Import endpoints from documentation
- Set Authorization header with JWT token

---

## Production Deployment

### Backend Deployment (Heroku/Railway/Render)
1. Set environment variables
2. Update MONGO_URI to production database
3. Set NODE_ENV=production
4. Deploy using platform CLI or Git

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Update API baseURL to production backend
3. Deploy `dist` folder
4. Configure environment variables

---

## Security Best Practices

1. **Never commit `.env` file**
2. **Use strong JWT_SECRET** (min 32 characters)
3. **Enable HTTPS** in production
4. **Validate all inputs** on backend
5. **Rate limit** authentication endpoints
6. **Sanitize user data** before storing
7. **Keep dependencies updated**

---

## Support & Resources

- **Documentation**: See `LOVABLE_FRONTEND_GUIDE.md`
- **API Reference**: See `API_DOCUMENTATION.md`
- **Design Guide**: See `HUMAN_DESIGN_IMPLEMENTATION.md`

---

## Quick Start Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] `.env` file configured
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Dashboard loads correctly

---

**🎉 You're all set! Start learning and teaching on SkillSwap!**
