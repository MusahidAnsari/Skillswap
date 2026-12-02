# SkillSwap - Quick Reference Card

## 🚀 Quick Start Commands

### Start Everything (Windows)
```bash
# Double-click this file or run:
start.bat
```

### Manual Start

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🌐 URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **API Base:** http://localhost:5000/api

---

## 📁 Important Files

### Configuration
- `backend/.env` - Environment variables
- `frontend/src/services/api.js` - API configuration
- `backend/server.js` - Server entry point
- `frontend/src/main.jsx` - Frontend entry point

### Key Components
- `frontend/src/App.jsx` - Routes
- `frontend/src/components/Navbar.jsx` - Navigation
- `frontend/src/store/authStore.js` - Auth state
- `frontend/src/store/skillStore.js` - Skill state

---

## 🔑 Environment Variables

```env
# Backend (.env)
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_secret_key
NODE_ENV=development

# Optional
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GROQ_API_KEY=your_groq_key
```

---

## 📡 API Endpoints Cheat Sheet

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
```

### Users
```
GET    /api/users/me
PUT    /api/users/me
POST   /api/users/upload
GET    /api/users/:id
```

### Skills
```
POST   /api/skills
GET    /api/skills
GET    /api/skills/:id
PUT    /api/skills/:id
DELETE /api/skills/:id
```

### Sessions
```
POST   /api/sessions
GET    /api/sessions
PUT    /api/sessions/:id/accept
PUT    /api/sessions/:id/reject
PUT    /api/sessions/:id/complete
PUT    /api/sessions/:id/rate
```

---

## 🎨 Tailwind Classes Quick Reference

### Buttons
```jsx
// Primary
className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600"

// Secondary
className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"

// Danger
className="px-6 py-3 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600"
```

### Cards
```jsx
className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm"
```

### Inputs
```jsx
className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-gray-900 dark:text-gray-100"
```

---

## 🔧 Common Tasks

### Add New API Endpoint

**1. Create Controller (backend/controllers/)**
```javascript
exports.myFunction = async (req, res) => {
  try {
    // Your logic
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

**2. Create Route (backend/routes/)**
```javascript
router.get('/my-endpoint', protect, myFunction);
```

**3. Add to server.js**
```javascript
app.use('/api/my-route', myRoutes);
```

**4. Add to Frontend API (frontend/src/services/api.js)**
```javascript
export const myAPI = {
  getData: () => API.get('/my-route/my-endpoint'),
};
```

---

### Add New Page

**1. Create Page Component (frontend/src/pages/)**
```jsx
const MyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Your content */}
    </div>
  );
};
export default MyPage;
```

**2. Add Route (frontend/src/App.jsx)**
```jsx
<Route path="/my-page" element={<ProtectedRoute><MyPage /></ProtectedRoute>} />
```

**3. Add to Navbar (frontend/src/components/Navbar.jsx)**
```jsx
{ name: 'My Page', path: '/my-page', icon: MyIcon }
```

---

### Add Zustand Store

**Create Store (frontend/src/store/)**
```javascript
import { create } from 'zustand';

const useMyStore = create((set) => ({
  data: [],
  loading: false,

  fetchData: async () => {
    set({ loading: true });
    // Fetch logic
    set({ data: result, loading: false });
  },
}));

export default useMyStore;
```

**Use in Component:**
```jsx
const { data, loading, fetchData } = useMyStore();
```

---

## 🐛 Debugging Tips

### Backend Issues
```bash
# Check logs
cd backend
npm run dev

# Check MongoDB connection
# Look for: "MongoDB Connected: ..."

# Check port
# Look for: "Server running on port 5000"
```

### Frontend Issues
```bash
# Check console
# Open browser DevTools (F12)
# Look for errors in Console tab

# Check network requests
# Open Network tab in DevTools
# Look for failed API calls
```

### Database Issues
```bash
# Check MongoDB is running
mongosh

# Or use MongoDB Compass GUI
```

---

## 🔐 Authentication Flow

### Login
```javascript
// Frontend
const { data } = await authAPI.login({ email, password });
login(data); // Store in Zustand
navigate('/dashboard');

// Backend
const token = jwt.sign({ id: user._id }, JWT_SECRET);
res.json({ token, ...user });
```

### Protected Route
```javascript
// Frontend
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />

// Backend
router.get('/protected', protect, controller);
```

---

## 💬 Socket.IO Events

### Client Side
```javascript
// Join session
socket.emit('join-session', { sessionId, userId });

// Send message
socket.emit('send-message', { sessionId, senderId, message });

// Listen for messages
socket.on('receive-message', (message) => {
  console.log(message);
});
```

### Server Side
```javascript
// In server.js
socket.on('send-message', async ({ sessionId, senderId, message }) => {
  const chat = await Chat.create({ session: sessionId, sender: senderId, message });
  io.to(sessionId).emit('receive-message', chat);
});
```

---

## 🎨 Theme Toggle

### Use Theme
```javascript
import { useTheme } from '../context/ThemeContext';

const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  {theme === 'light' ? <Moon /> : <Sun />}
</button>
```

---

## 📊 Database Queries

### Find with Population
```javascript
const sessions = await Session.find({ learner: userId })
  .populate('skill')
  .populate('teacher', 'name profileImage rating')
  .sort({ createdAt: -1 });
```

### Update
```javascript
const user = await User.findByIdAndUpdate(
  userId,
  { $inc: { credits: 5 } },
  { new: true }
);
```

### Aggregation
```javascript
const topUsers = await User.aggregate([
  { $match: { rating: { $gt: 0 } } },
  { $sort: { rating: -1 } },
  { $limit: 10 }
]);
```

---

## 🚨 Error Handling

### Backend
```javascript
try {
  // Your logic
} catch (error) {
  console.error(error);
  res.status(500).json({ message: error.message });
}
```

### Frontend
```javascript
try {
  const { data } = await api.call();
  // Success
} catch (error) {
  setError(error.response?.data?.message || 'Something went wrong');
}
```

---

## 📦 Package Management

### Install New Package

**Backend:**
```bash
cd backend
npm install package-name
```

**Frontend:**
```bash
cd frontend
npm install package-name
```

### Update Packages
```bash
npm update
```

### Check Outdated
```bash
npm outdated
```

---

## 🔍 Useful Commands

### Check Node Version
```bash
node --version
```

### Check npm Version
```bash
npm --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build for Production

**Backend:**
```bash
npm start
```

**Frontend:**
```bash
npm run build
npm run preview
```

---

## 📱 Responsive Breakpoints

```javascript
// Tailwind breakpoints
sm: '640px'   // Mobile landscape
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large
```

**Usage:**
```jsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
```

---

## 🎯 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] MongoDB connected
- [ ] Can register new user
- [ ] Can login
- [ ] Can create skill
- [ ] Can book session
- [ ] Can chat
- [ ] Can video call
- [ ] Dark mode works

---

## 📞 Quick Help

**Issue:** Port already in use
**Fix:** Change PORT in .env or kill process

**Issue:** MongoDB connection failed
**Fix:** Check MONGO_URI and MongoDB is running

**Issue:** JWT token invalid
**Fix:** Clear localStorage and re-login

**Issue:** Socket.IO not connecting
**Fix:** Check backend is running and user is authenticated

**Issue:** Video call not working
**Fix:** Allow camera/microphone permissions

---

## 📚 Documentation Links

- **Setup Guide:** SETUP_GUIDE.md
- **API Docs:** API_DOCUMENTATION.md
- **Testing:** TESTING_CHECKLIST.md
- **Design Guide:** LOVABLE_FRONTEND_GUIDE.md
- **Project Summary:** PROJECT_SUMMARY.md

---

## 🎉 Quick Test

```bash
# 1. Start servers
start.bat

# 2. Open browser
http://localhost:5173

# 3. Register account
# 4. Add a skill
# 5. Book a session
# 6. Test chat
# 7. Test video call

# ✅ If all works, you're ready!
```

---

**Keep this card handy for quick reference during development!**
