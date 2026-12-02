# SkillSwap - Testing & Verification Checklist

## 🚀 Quick Start Verification

### Prerequisites Check
- [ ] Node.js installed (v16+)
- [ ] MongoDB running (local or Atlas)
- [ ] Backend `.env` file configured
- [ ] Dependencies installed (backend & frontend)

---

## 🔧 Installation Verification

### Backend Setup
```bash
cd backend
npm install
```
- [ ] No installation errors
- [ ] All dependencies installed successfully
- [ ] `node_modules` folder created

### Frontend Setup
```bash
cd frontend
npm install
```
- [ ] No installation errors
- [ ] All dependencies installed successfully
- [ ] `node_modules` folder created

---

## 🌐 Server Startup

### Backend Server
```bash
cd backend
npm run dev
```
**Expected Output:**
```
Server running on port 5000
MongoDB Connected: <your-connection-string>
```

**Checklist:**
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] Port 5000 is accessible
- [ ] Console shows "Server running on port 5000"

### Frontend Server
```bash
cd frontend
npm run dev
```
**Expected Output:**
```
VITE v5.x.x ready in xxx ms
➜ Local: http://localhost:5173/
```

**Checklist:**
- [ ] Vite starts without errors
- [ ] Port 5173 is accessible
- [ ] Browser opens automatically (or manually open)
- [ ] No console errors in terminal

---

## 🎨 UI/UX Verification

### Landing Page (/)
- [ ] Page loads correctly
- [ ] All sections visible (Hero, Stats, How It Works, Why SkillSwap, CTA)
- [ ] "Get Started Free" button works
- [ ] "Browse Skills" button works
- [ ] Navigation bar visible
- [ ] Dark mode toggle works
- [ ] Responsive on mobile/tablet/desktop

### Theme Toggle
- [ ] Light mode displays correctly
- [ ] Dark mode displays correctly
- [ ] Theme persists on page reload
- [ ] Smooth transition between themes
- [ ] All colors readable in both modes

---

## 🔐 Authentication Flow

### Registration (/register)
**Test Steps:**
1. Click "Sign Up" or "Get Started Free"
2. Fill form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
3. Click "Register"

**Checklist:**
- [ ] Form validation works (empty fields)
- [ ] Email validation works (invalid format)
- [ ] Password validation works (min length)
- [ ] Registration successful
- [ ] Auto-redirect to /dashboard
- [ ] User receives 5 starting credits
- [ ] Token stored in localStorage
- [ ] Navbar shows user info

### Login (/login)
**Test Steps:**
1. Logout first
2. Click "Login"
3. Enter credentials
4. Click "Login"

**Checklist:**
- [ ] Form validation works
- [ ] Login successful with correct credentials
- [ ] Error shown with wrong credentials
- [ ] Auto-redirect to /dashboard
- [ ] Token stored in localStorage
- [ ] User data loaded correctly

### Logout
**Test Steps:**
1. Click "Logout" button in navbar

**Checklist:**
- [ ] Logout successful
- [ ] Redirect to landing page
- [ ] Token removed from localStorage
- [ ] Navbar shows login/signup buttons
- [ ] Cannot access protected routes

---

## 📊 Dashboard (/dashboard)

### Initial Load
**Checklist:**
- [ ] Dashboard loads correctly
- [ ] User profile displayed (name, bio, image)
- [ ] Credits shown correctly (5 for new users)
- [ ] Rating displayed (0.0 for new users)
- [ ] Total sessions shown (0 for new users)
- [ ] "Skills I Offer" section visible
- [ ] "Skills I Want" section visible
- [ ] Empty states shown when no skills
- [ ] "Browse Skills" button works
- [ ] "Edit Profile" button works

---

## 📚 Skills Marketplace (/skills)

### Browse Skills
**Checklist:**
- [ ] Skills page loads
- [ ] "Add Skill" button visible
- [ ] Search bar works
- [ ] Category filter works
- [ ] Level filter works
- [ ] Skills displayed in grid/list
- [ ] Each skill shows: title, category, level, teacher info
- [ ] "Book Session" button visible on each skill

### Create Skill
**Test Steps:**
1. Click "Add Skill"
2. Fill form:
   - Title: "JavaScript Basics"
   - Category: "Programming"
   - Description: "Learn JavaScript fundamentals"
   - Level: "Beginner"
3. Click "Create"

**Checklist:**
- [ ] Modal opens correctly
- [ ] Form validation works
- [ ] Skill created successfully
- [ ] Modal closes after creation
- [ ] New skill appears in list
- [ ] Skill appears in dashboard "Skills I Offer"
- [ ] Success message shown

### Search & Filter
**Test Steps:**
1. Enter search term
2. Select category
3. Select level

**Checklist:**
- [ ] Search filters skills by title/description
- [ ] Category filter works
- [ ] Level filter works
- [ ] Multiple filters work together
- [ ] Results update in real-time
- [ ] "No skills found" shown when empty

### Edit Skill
**Test Steps:**
1. Click "Edit" on your skill
2. Update information
3. Click "Save"

**Checklist:**
- [ ] Edit modal opens
- [ ] Current data pre-filled
- [ ] Changes saved successfully
- [ ] Skill updated in list
- [ ] Success message shown

### Delete Skill
**Test Steps:**
1. Click "Delete" on your skill
2. Confirm deletion

**Checklist:**
- [ ] Confirmation dialog shown
- [ ] Skill deleted successfully
- [ ] Skill removed from list
- [ ] Success message shown

---

## 📅 Session Management (/sessions)

### Book Session
**Test Steps:**
1. Go to /skills
2. Find a skill (not your own)
3. Click "Book Session"
4. Fill form:
   - Date: Future date
   - Time: Any time
   - Duration: 60 minutes
   - Credits: 5
   - Message: "I want to learn this"
5. Click "Book"

**Checklist:**
- [ ] Modal opens correctly
- [ ] Date picker works
- [ ] Time picker works
- [ ] Duration selector works
- [ ] Credit input works
- [ ] Cannot book with insufficient credits
- [ ] Session created successfully
- [ ] Credits NOT deducted yet (pending)
- [ ] Session appears in /sessions
- [ ] Status shows "pending"

### View Sessions
**Checklist:**
- [ ] Sessions page loads
- [ ] Tabs visible: All, Pending, Accepted, Completed
- [ ] Sessions filtered by tab
- [ ] Each session shows: skill, teacher/learner, date, time, status
- [ ] Action buttons visible based on status

### Accept Session (as Teacher)
**Test Steps:**
1. Login as teacher account
2. Go to /sessions
3. Find pending session
4. Click "Accept"

**Checklist:**
- [ ] Accept button visible
- [ ] Session accepted successfully
- [ ] Status changes to "accepted"
- [ ] Credits deducted from learner
- [ ] "Join Video Call" button appears
- [ ] "Chat" button appears
- [ ] Success message shown

### Reject Session (as Teacher)
**Test Steps:**
1. Find pending session
2. Click "Reject"

**Checklist:**
- [ ] Reject button visible
- [ ] Confirmation dialog shown
- [ ] Session rejected successfully
- [ ] Status changes to "rejected"
- [ ] Credits refunded to learner
- [ ] Success message shown

### Cancel Session
**Test Steps:**
1. Find accepted session
2. Click "Cancel"

**Checklist:**
- [ ] Cancel button visible
- [ ] Confirmation dialog shown
- [ ] Session cancelled successfully
- [ ] Status changes to "cancelled"
- [ ] Credits refunded to learner
- [ ] Success message shown

### Complete Session (as Teacher)
**Test Steps:**
1. Find accepted session
2. Click "Mark as Completed"

**Checklist:**
- [ ] Complete button visible
- [ ] Session completed successfully
- [ ] Status changes to "completed"
- [ ] Credits transferred to teacher
- [ ] "Rate Now" button appears for learner
- [ ] Success message shown

### Rate Session (as Learner)
**Test Steps:**
1. Find completed session
2. Click "Rate Now"
3. Select rating (1-5 stars)
4. Enter feedback
5. Click "Submit"

**Checklist:**
- [ ] Rating modal opens
- [ ] Star rating works
- [ ] Feedback textarea works
- [ ] Rating submitted successfully
- [ ] Teacher's rating updated
- [ ] Rating shown on session
- [ ] Success message shown

---

## 💬 Real-time Chat (/chat/:sessionId)

### Access Chat
**Test Steps:**
1. Go to accepted session
2. Click "Chat" button

**Checklist:**
- [ ] Chat page loads
- [ ] Session info displayed
- [ ] Message history loaded
- [ ] Message input visible
- [ ] Send button visible

### Send Messages
**Test Steps:**
1. Type message
2. Click send or press Enter

**Checklist:**
- [ ] Message sent successfully
- [ ] Message appears in chat
- [ ] Message shows sender info
- [ ] Timestamp displayed
- [ ] Input cleared after send
- [ ] Auto-scroll to bottom

### Real-time Updates
**Test Steps:**
1. Open chat in two browsers (teacher & learner)
2. Send message from one
3. Check if received in other

**Checklist:**
- [ ] Messages received in real-time
- [ ] No page refresh needed
- [ ] Typing indicator works
- [ ] Online status shown
- [ ] Messages ordered correctly

---

## 📹 Video Call (/video/:sessionId)

### Start Video Call
**Test Steps:**
1. Go to accepted session
2. Click "Video Call" button

**Checklist:**
- [ ] Video page loads
- [ ] Camera permission requested
- [ ] Microphone permission requested
- [ ] Local video preview shown
- [ ] Controls visible (mute, camera, end call)

### Join Call
**Test Steps:**
1. Open video call in two browsers
2. Join from both sides

**Checklist:**
- [ ] WebRTC connection established
- [ ] Remote video visible
- [ ] Audio working
- [ ] Video quality acceptable
- [ ] No significant lag

### Call Controls
**Checklist:**
- [ ] Mute/unmute audio works
- [ ] Enable/disable video works
- [ ] Screen share works (if implemented)
- [ ] End call works
- [ ] Redirect after call ends

---

## 👤 Profile Management (/profile)

### View Profile
**Checklist:**
- [ ] Profile page loads
- [ ] User info displayed
- [ ] Profile image shown (or placeholder)
- [ ] Bio displayed
- [ ] Stats shown (credits, rating, sessions)
- [ ] Skills offered listed
- [ ] Skills wanted listed
- [ ] Achievements displayed
- [ ] Reviews section visible

### Edit Profile
**Test Steps:**
1. Click "Edit Profile"
2. Update name, bio
3. Click "Save"

**Checklist:**
- [ ] Edit mode activated
- [ ] Current data pre-filled
- [ ] Changes saved successfully
- [ ] Profile updated
- [ ] Success message shown

### Upload Profile Image
**Test Steps:**
1. Click "Upload Image"
2. Select image file
3. Upload

**Checklist:**
- [ ] File picker opens
- [ ] Image preview shown
- [ ] Upload progress shown
- [ ] Image uploaded successfully
- [ ] Profile image updated
- [ ] Image displayed correctly

### AI Bio Generator (if enabled)
**Test Steps:**
1. Click "Generate Bio with AI"
2. Wait for generation

**Checklist:**
- [ ] AI button visible
- [ ] Loading state shown
- [ ] Bio generated successfully
- [ ] Bio inserted in textarea
- [ ] Can edit generated bio

---

## 🏆 Leaderboard (/leaderboard)

### View Leaderboard
**Checklist:**
- [ ] Leaderboard page loads
- [ ] Top users displayed
- [ ] Ranking numbers shown
- [ ] User info displayed (name, image)
- [ ] Stats shown (rating, sessions, credits)
- [ ] Sorted by rating (highest first)
- [ ] Current user highlighted (if in top)
- [ ] Responsive layout

---

## 🔔 Notifications & Feedback

### Success Messages
**Checklist:**
- [ ] Shown after successful actions
- [ ] Auto-dismiss after 3-5 seconds
- [ ] Positioned correctly (top-right)
- [ ] Readable in both themes

### Error Messages
**Checklist:**
- [ ] Shown on errors
- [ ] Clear error description
- [ ] Red/warning color
- [ ] Dismissible

### Loading States
**Checklist:**
- [ ] Spinner shown during API calls
- [ ] Button disabled during submission
- [ ] Loading text shown
- [ ] No double submissions

---

## 📱 Responsive Design

### Mobile (< 768px)
**Checklist:**
- [ ] Hamburger menu works
- [ ] All pages accessible
- [ ] Forms usable
- [ ] Buttons touch-friendly (min 44x44px)
- [ ] Text readable
- [ ] Images scale correctly
- [ ] No horizontal scroll

### Tablet (768px - 1024px)
**Checklist:**
- [ ] Layout adapts correctly
- [ ] Grid columns adjust
- [ ] Navigation works
- [ ] All features accessible

### Desktop (> 1024px)
**Checklist:**
- [ ] Full layout displayed
- [ ] Optimal spacing
- [ ] All features visible
- [ ] No layout issues

---

## 🔒 Security & Validation

### Input Validation
**Checklist:**
- [ ] Email format validated
- [ ] Password length validated
- [ ] Required fields enforced
- [ ] XSS protection (no script injection)
- [ ] SQL injection protection

### Authentication
**Checklist:**
- [ ] Protected routes require login
- [ ] Invalid tokens rejected
- [ ] Expired tokens handled
- [ ] Unauthorized access blocked

### Authorization
**Checklist:**
- [ ] Users can only edit own skills
- [ ] Users can only delete own skills
- [ ] Session participants only can chat
- [ ] Session participants only can video call

---

## ⚡ Performance

### Page Load Times
**Checklist:**
- [ ] Landing page < 2 seconds
- [ ] Dashboard < 3 seconds
- [ ] Skills page < 3 seconds
- [ ] No unnecessary re-renders

### API Response Times
**Checklist:**
- [ ] Login/Register < 1 second
- [ ] Fetch skills < 2 seconds
- [ ] Create session < 1 second
- [ ] No timeout errors

---

## 🐛 Common Issues & Solutions

### Issue: MongoDB Connection Failed
**Solution:**
- Check if MongoDB is running
- Verify MONGO_URI in .env
- Check network connection
- Whitelist IP in Atlas

### Issue: Port Already in Use
**Solution:**
- Change PORT in .env
- Kill process using port
- Use different port

### Issue: JWT Token Invalid
**Solution:**
- Clear localStorage
- Re-login
- Check JWT_SECRET

### Issue: Socket.IO Not Connecting
**Solution:**
- Check backend is running
- Verify user is authenticated
- Check browser console

### Issue: Video Call Not Working
**Solution:**
- Allow camera/microphone permissions
- Check WebRTC compatibility
- Verify both users in same session

---

## ✅ Final Verification

### Complete User Journey
**Test Steps:**
1. Register new account
2. Add a skill you can teach
3. Browse and book a session
4. Accept session (as teacher)
5. Join chat
6. Join video call
7. Complete session
8. Rate session
9. Check leaderboard

**Checklist:**
- [ ] All steps completed successfully
- [ ] No errors encountered
- [ ] Credits system working
- [ ] Rating system working
- [ ] Real-time features working

---

## 📝 Testing Notes

**Date Tested:** _______________

**Tester:** _______________

**Browser:** _______________

**OS:** _______________

**Issues Found:**
1. _______________
2. _______________
3. _______________

**Overall Status:** ⬜ Pass  ⬜ Fail

---

**🎉 If all checks pass, your SkillSwap platform is ready to use!**
