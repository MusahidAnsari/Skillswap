# SkillSwap - Peer-to-Peer Skill Exchange Platform

[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> A modern, full-stack skill exchange platform where users teach and learn using a credit-based economy. Built with React, Node.js, Express, MongoDB, Socket.IO, and WebRTC.

---

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**SkillSwap** is a peer-to-peer skill exchange platform that enables users to:
- **Teach** skills they're good at and earn credits
- **Learn** new skills by spending credits
- **Connect** with experts through video calls and chat
- **Build** their reputation through ratings and reviews

**No money involved** - just a pure skill exchange economy!

---

## ✨ Features

### 🔐 Authentication & Security
- JWT-based authentication
- Secure password hashing (bcrypt)
- Protected routes
- Rate limiting on auth endpoints
- Helmet.js security headers

### 💳 Credit System
- New users start with 5 credits
- Earn credits by teaching
- Spend credits to learn
- Real-time credit updates
- Transaction history

### 📚 Skills Marketplace
- Browse available skills
- Search and filter (category, level)
- Create and manage skills
- View teacher profiles
- Skill recommendations

### 📅 Session Management
- Book sessions with teachers
- Accept/reject requests
- Real-time status updates
- Session history
- Calendar integration

### 💬 Real-time Chat
- Socket.IO powered messaging
- Typing indicators
- Online/offline status
- Message history
- Session-based chat rooms

### 📹 Video Calling
- WebRTC peer-to-peer video
- Audio/video controls
- Screen sharing
- Call quality indicators
- End call functionality

### ⭐ Rating System
- 5-star rating scale
- Written feedback
- Teacher rating calculation
- Review display
- Rating-based leaderboard

### 🏆 Gamification
- Achievement badges
- Leaderboard rankings
- Progress tracking
- Milestone rewards

### 🎨 Modern UI/UX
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

## 🛠️ Tech Stack

### Frontend
- **React** 19.2.0 - UI library
- **React Router** 6.20.1 - Routing
- **Zustand** 4.4.7 - State management
- **Axios** 1.6.2 - HTTP client
- **Socket.IO Client** 4.8.3 - Real-time communication
- **Tailwind CSS** 3.4.0 - Styling
- **Lucide React** 0.575.0 - Icons
- **Vite** 7.3.1 - Build tool

### Backend
- **Node.js** with **Express** 4.18.2
- **MongoDB** with **Mongoose** 8.0.3
- **Socket.IO** 4.8.3 - Real-time features
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Image uploads
- **Groq/OpenAI** - AI features
- **Helmet** & **Rate Limit** - Security

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local or Atlas)
- **Git** (optional)

### Installation

**1. Clone the repository (or download ZIP)**
```bash
git clone <repository-url>
cd "Barter System 2.0"
```

**2. Install Backend Dependencies**
```bash
cd backend
npm install
```

**3. Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

**4. Configure Environment Variables**
```bash
cd ../backend
copy .env.example .env
```

Edit `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=replace_with_a_long_random_secret_before_deploying
NODE_ENV=development
FRONTEND_URL=http://localhost:5173,https://your-frontend.example.com
```

`FRONTEND_URL` accepts a comma-separated list of frontend origins. Replace the example production URL with your deployed frontend URL. Keep real credentials only in local `.env` files; those files are ignored by Git.

**5. Start the Application**

**Option A: Use Quick Start Script (Windows)**
```bash
start.bat
```

**Option B: Manual Start**

*Terminal 1 - Backend:*
```bash
cd backend
npm run dev
```

*Terminal 2 - Frontend:*
```bash
cd frontend
npm run dev
```

**6. Open Browser**
```
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

---

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the frontend. Before deployment:

1. In GitHub, add the Actions repository variable `VITE_API_URL` with your deployed backend API URL, including `/api`.
2. On the backend host, set `FRONTEND_URL` to the GitHub Pages site origin (for example, `https://your-account.github.io`). Multiple origins can be comma-separated.
3. Configure database, JWT, Cloudinary, and AI credentials as environment variables on the backend host. Keep private credentials out of the frontend build and Git.

---

## 📚 Documentation

Comprehensive documentation is available:

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference
- **[TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)** - Testing and verification guide
- **[LOVABLE_FRONTEND_GUIDE.md](LOVABLE_FRONTEND_GUIDE.md)** - Frontend design guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project overview and architecture
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Developer quick reference
- **[FLOW_DIAGRAMS.md](FLOW_DIAGRAMS.md)** - Visual flow diagrams

---

## 📁 Project Structure

```
Barter System 2.0/
├── backend/              # Node.js + Express backend
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── .env             # Environment variables
│   └── server.js        # Entry point
│
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # Context providers
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   ├── store/       # Zustand stores
│   │   ├── App.jsx      # Main component
│   │   └── main.jsx     # Entry point
│   └── package.json
│
├── README.md            # This file
├── SETUP_GUIDE.md       # Setup instructions
├── API_DOCUMENTATION.md # API reference
└── start.bat            # Quick start script
```

---

## 📸 Screenshots

### Landing Page
Clean, modern landing page with dark mode support

### Dashboard
User dashboard showing credits, rating, and skills

### Skills Marketplace
Browse and search for skills with filters

### Session Management
Manage bookings, accept/reject requests

### Real-time Chat
Socket.IO powered messaging with typing indicators

### Video Calling
WebRTC video calls with audio/video controls

---

## 🎯 Key User Flows

### 1. New User Registration
1. Visit landing page
2. Click "Get Started Free"
3. Fill registration form
4. Auto-login with 5 starting credits
5. Redirect to dashboard

### 2. Teaching Flow
1. Add skills to profile
2. Receive session requests
3. Accept/reject requests
4. Conduct session (video/chat)
5. Mark as completed
6. Earn credits
7. Receive rating

### 3. Learning Flow
1. Browse skills marketplace
2. Book session with teacher
3. Wait for acceptance
4. Join video call or chat
5. Complete session
6. Rate teacher

---

## 🔧 Configuration

### Backend Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/skillswap

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this

# Optional: Image Upload
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional: AI Features
GROQ_API_KEY=your_groq_api_key
# OR
OPENAI_API_KEY=your_openai_api_key
```

### Frontend Configuration

Update API base URL in `frontend/src/services/api.js` if needed:
```javascript
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});
```

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
GET    /api/auth/profile     - Get current user
```

### Users
```
GET    /api/users/me         - Get my profile
PUT    /api/users/me         - Update profile
POST   /api/users/upload     - Upload image
GET    /api/users/:id        - Get user by ID
```

### Skills
```
POST   /api/skills           - Create skill
GET    /api/skills           - Get all skills
GET    /api/skills/:id       - Get skill by ID
PUT    /api/skills/:id       - Update skill
DELETE /api/skills/:id       - Delete skill
```

### Sessions
```
POST   /api/sessions         - Create session
GET    /api/sessions         - Get all sessions
PUT    /api/sessions/:id/accept   - Accept session
PUT    /api/sessions/:id/reject   - Reject session
PUT    /api/sessions/:id/complete - Complete session
PUT    /api/sessions/:id/rate     - Rate session
```

**See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete API reference**

---

## 🧪 Testing

Follow the comprehensive testing checklist:

```bash
# See TESTING_CHECKLIST.md for detailed testing guide
```

**Quick Test:**
1. Start both servers
2. Register new account
3. Add a skill
4. Book a session
5. Test chat and video call

---

## 🚀 Deployment

### Backend Deployment
**Platforms:** Heroku, Railway, Render, AWS

1. Set environment variables
2. Update MONGO_URI to production database
3. Set NODE_ENV=production
4. Deploy

### Frontend Deployment
**Platforms:** Vercel, Netlify, AWS Amplify

1. Build: `npm run build`
2. Update API baseURL to production
3. Deploy `dist` folder

**See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions**

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🙏 Acknowledgments

- React team for the amazing library
- MongoDB for the database
- Socket.IO for real-time features
- Tailwind CSS for styling
- All open-source contributors

---

## 📞 Support

**Need help?**
- Check [SETUP_GUIDE.md](SETUP_GUIDE.md)
- Review [TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)
- See [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

---

## 🎉 Get Started Now!

```bash
# Quick start (Windows)
start.bat

# Or manually
cd backend && npm run dev
cd frontend && npm run dev
```

**Visit http://localhost:5173 and start learning!**

---

**Made with ❤️ for the learning community**
