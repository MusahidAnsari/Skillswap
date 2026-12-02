# 🚀 SkillSwap - Getting Started Guide

## Welcome to SkillSwap! 👋

This guide will help you get your skill exchange platform up and running in **5 minutes**.

---

## 📋 Before You Start

Make sure you have:
- ✅ **Node.js** installed (v16 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** running (local or Atlas) - [Download](https://www.mongodb.com/)
- ✅ A code editor (VS Code recommended)
- ✅ A web browser (Chrome, Firefox, Edge)

---

## 🎯 Quick Start (3 Steps)

### Step 1: Install Dependencies

Open terminal in project folder:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

**Expected:** No errors, all packages installed successfully.

---

### Step 2: Configure Environment

```bash
# Navigate to backend
cd backend

# The .env file already exists!
# Just verify it has:
```

Open `backend/.env` and check:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
Replace `MONGO_URI` with your Atlas connection string.

---

### Step 3: Start the Application

**Option A: One-Click Start (Windows)**
```bash
# Just double-click this file:
start.bat
```

**Option B: Manual Start**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Expected Output:**

Backend:
```
Server running on port 5000
MongoDB Connected: ...
```

Frontend:
```
VITE ready in xxx ms
➜ Local: http://localhost:5173/
```

---

## 🌐 Access the Application

Open your browser and visit:

```
http://localhost:5173
```

You should see the **SkillSwap landing page**! 🎉

---

## 🎮 Try It Out!

### 1. Register an Account
- Click "Get Started Free"
- Fill in your details
- Submit

**You'll get 5 free credits!** 💰

### 2. Add Your First Skill
- Go to "Skills" page
- Click "Add Skill"
- Fill in:
  - Title: "JavaScript Basics"
  - Category: "Programming"
  - Description: "Learn JavaScript fundamentals"
  - Level: "Beginner"
- Submit

### 3. Browse Skills
- Search for skills
- Filter by category
- View teacher profiles

### 4. Book a Session
- Find a skill you want to learn
- Click "Book Session"
- Choose date, time, duration
- Submit booking

### 5. Test Real-time Features
- Accept a session (as teacher)
- Click "Chat" to test messaging
- Click "Video Call" to test video

---

## 🎨 Explore Features

### Dark Mode
- Click the moon/sun icon in navbar
- Toggle between light and dark themes

### Profile
- Click "Profile" in navbar
- Edit your information
- Upload profile image
- View your stats

### Leaderboard
- Click "Leaderboard" in navbar
- See top-rated users
- Check rankings

### Sessions
- Click "Sessions" in navbar
- View all your bookings
- Manage session status
- Rate completed sessions

---

## 📚 Documentation Quick Links

### Need Help?
- 📖 **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- 🔧 **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Developer quick reference
- ✅ **[TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)** - Testing guide

### For Developers
- 📡 **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference
- 🏗️ **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Architecture overview
- 📊 **[FLOW_DIAGRAMS.md](FLOW_DIAGRAMS.md)** - Visual flow diagrams

### For Designers
- 🎨 **[LOVABLE_FRONTEND_GUIDE.md](LOVABLE_FRONTEND_GUIDE.md)** - Design guide

---

## 🐛 Troubleshooting

### Problem: Backend won't start
**Solution:**
```bash
# Check if MongoDB is running
mongosh

# Check if port 5000 is free
# On Windows:
netstat -ano | findstr :5000
```

### Problem: Frontend won't start
**Solution:**
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problem: Can't connect to MongoDB
**Solution:**
- **Local MongoDB:** Make sure MongoDB service is running
- **MongoDB Atlas:** Check your connection string and IP whitelist

### Problem: JWT Token Invalid
**Solution:**
- Clear browser localStorage
- Re-login to get new token

---

## 🎯 What to Do Next?

### 1. Customize Your Profile
- Add a bio
- Upload profile image
- List your skills

### 2. Create Skills
- Add skills you can teach
- Add skills you want to learn

### 3. Start Teaching
- Wait for session requests
- Accept bookings
- Conduct sessions
- Earn credits

### 4. Start Learning
- Browse available skills
- Book sessions
- Learn from experts
- Rate your experience

---

## 📊 Understanding the Credit System

```
New User → 5 Credits
    ↓
Book Session → Credits Held (pending)
    ↓
Teacher Accepts → Credits Deducted
    ↓
Session Completed → Credits Transferred to Teacher
    ↓
Learner Rates → Teacher's Rating Updated
```

**Key Points:**
- 💰 Start with 5 credits
- 📚 Spend credits to learn
- 🎓 Earn credits by teaching
- ⭐ Build reputation through ratings

---

## 🔐 Security Tips

1. **Change JWT_SECRET** in production
2. **Use strong passwords**
3. **Keep dependencies updated**
4. **Enable HTTPS** in production
5. **Whitelist IPs** in MongoDB Atlas

---

## 🚀 Deployment Ready?

When you're ready to deploy:

### Backend
- Heroku, Railway, Render, or AWS
- Set environment variables
- Use production MongoDB

### Frontend
- Vercel, Netlify, or AWS Amplify
- Update API baseURL
- Build and deploy

**See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions.**

---

## 📞 Need More Help?

### Documentation Files
- **SETUP_GUIDE.md** - Complete setup guide
- **API_DOCUMENTATION.md** - API reference
- **TESTING_CHECKLIST.md** - Testing guide
- **QUICK_REFERENCE.md** - Quick reference
- **PROJECT_SUMMARY.md** - Project overview
- **FLOW_DIAGRAMS.md** - Visual diagrams

### Quick Commands
```bash
# Start everything
start.bat

# Backend only
cd backend && npm run dev

# Frontend only
cd frontend && npm run dev

# Install dependencies
npm install

# Build for production
npm run build
```

---

## ✅ Success Checklist

Before you start developing, verify:

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] MongoDB connected successfully
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Dashboard loads correctly
- [ ] Can create skills
- [ ] Can book sessions
- [ ] Dark mode works
- [ ] Responsive on mobile

---

## 🎉 You're All Set!

Your SkillSwap platform is ready to use!

**Key URLs:**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API: http://localhost:5000/api

**Next Steps:**
1. Register an account
2. Add your skills
3. Start teaching or learning
4. Build your reputation
5. Earn credits!

---

## 💡 Pro Tips

### For Teachers
- Add detailed skill descriptions
- Set competitive credit rates
- Respond quickly to requests
- Provide quality sessions
- Build your rating

### For Learners
- Browse multiple skills
- Read teacher reviews
- Book sessions in advance
- Be prepared for sessions
- Leave honest ratings

### For Developers
- Use QUICK_REFERENCE.md for common tasks
- Check API_DOCUMENTATION.md for endpoints
- Follow TESTING_CHECKLIST.md for testing
- Read PROJECT_SUMMARY.md for architecture

---

## 🌟 Features at a Glance

✅ **Authentication** - Secure JWT-based login
✅ **Credit System** - Earn and spend credits
✅ **Skills Marketplace** - Browse and search skills
✅ **Session Booking** - Schedule learning sessions
✅ **Real-time Chat** - Socket.IO messaging
✅ **Video Calling** - WebRTC video calls
✅ **Rating System** - Rate teachers and sessions
✅ **Leaderboard** - See top-rated users
✅ **Dark Mode** - Toggle light/dark themes
✅ **Responsive** - Works on all devices
✅ **AI Assistant** - Get AI-powered help (optional)

---

## 🎊 Happy Learning & Teaching!

**Welcome to the SkillSwap community!**

Start exchanging skills, building connections, and growing together.

---

**Questions? Check the documentation files or review the troubleshooting section above.**

**Ready to start? Run `start.bat` and visit http://localhost:5173!** 🚀
