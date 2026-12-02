# 🧪 SkillSwap Testing Checklist - Week 2

## 📋 Backend Testing

### Authentication Tests
- [ ] Register with new email → Success
- [ ] Register with existing email → Error 400
- [ ] Login with correct credentials → Token returned
- [ ] Login with wrong password → Error 401
- [ ] Access protected route without token → Error 401
- [ ] Access protected route with valid token → Success

### Skill CRUD Tests
- [ ] Create skill (authenticated) → Success
- [ ] Create skill (no auth) → Error 401
- [ ] Get all skills (public) → Success
- [ ] Get skill by ID → Success
- [ ] Update own skill → Success
- [ ] Update someone else's skill → Error 403 ✅
- [ ] Delete own skill → Success
- [ ] Delete someone else's skill → Error 403 ✅
- [ ] Delete without auth → Error 401 ✅

### Filtering Tests
- [ ] Filter by category → Only matching skills ✅
- [ ] Filter by level → Only matching skills ✅
- [ ] Search by keyword → Title/description match ✅
- [ ] Combine filters → All conditions met ✅
- [ ] Empty filters → All skills returned

### Profile Tests
- [ ] Get own profile → Returns user data ✅
- [ ] Update bio → Profile updated
- [ ] Update profile image → URL saved
- [ ] Get other user profile → Public data only
- [ ] Profile excludes password → Never exposed ✅

### Image Upload Tests
- [ ] Upload valid image → Cloudinary URL returned
- [ ] Upload without auth → Error 401
- [ ] Upload non-image file → Error 400
- [ ] Upload > 5MB → Error 400

---

## 🎨 Frontend Testing

### Authentication Flow
- [ ] Register form validation works
- [ ] Successful registration → Redirect to dashboard
- [ ] Login form validation works
- [ ] Successful login → Token stored in localStorage
- [ ] Logout → Token removed, redirect to login
- [ ] Protected routes redirect to login when not authenticated

### Dashboard Tests
- [ ] Profile image displays (or avatar fallback) ✅
- [ ] User stats display correctly (credits, rating, sessions)
- [ ] Skills offered list renders ✅
- [ ] Skills wanted list renders ✅
- [ ] Empty states show with CTA links ✅
- [ ] Action buttons navigate correctly

### Skills Marketplace Tests
- [ ] Skill cards render properly ✅
- [ ] Search input filters in real-time ✅
- [ ] Category dropdown filters correctly ✅
- [ ] Level dropdown filters correctly ✅
- [ ] Add skill form opens/closes
- [ ] Create skill → Appears in list
- [ ] Edit own skill → Form pre-fills, updates on save
- [ ] Delete own skill → Removed from list
- [ ] Edit/Delete buttons only show for owner ✅
- [ ] Loading state displays during fetch

### Profile Page Tests
- [ ] Profile data loads correctly
- [ ] Edit mode toggles
- [ ] Bio updates reflect immediately ✅
- [ ] Image upload shows progress indicator
- [ ] Uploaded image displays instantly ✅
- [ ] Skills sections populate correctly

### State Management Tests
- [ ] Zustand auth state persists on refresh
- [ ] User data updates across components
- [ ] Skills store syncs with backend
- [ ] Filters update URL params (optional)

---

## 🔧 Manual Testing Steps

### Test 1: Complete User Journey
1. Register new account
2. Verify redirect to dashboard
3. Add bio and upload profile image
4. Create 2 skills (1 offer, 1 want)
5. Browse skills marketplace
6. Search for a skill
7. Filter by category
8. Edit your own skill
9. Try to edit someone else's skill (should fail)
10. Delete your skill
11. Logout and login again
12. Verify data persists

### Test 2: Security Testing
1. Try accessing /dashboard without login → Redirect
2. Try accessing /api/skills (POST) without token → 401
3. Try updating another user's skill → 403
4. Try deleting another user's skill → 403
5. Check password never appears in responses

### Test 3: Edge Cases
1. Empty search → All skills
2. No skills in database → Empty state
3. No profile image → Avatar fallback
4. Very long bio → Truncation/scrolling
5. Special characters in search
6. Multiple filters at once

---

## ✅ Week 2 Completion Checklist

### Backend Complete
- [x] User schema with bio, profileImage, skills, credits
- [x] Skill model with category, level, createdBy
- [x] Session model for bookings
- [x] JWT authentication working
- [x] Protected routes with middleware
- [x] Skill CRUD with ownership validation
- [x] Profile update APIs
- [x] Image upload to Cloudinary
- [x] Search & filtering with indexes
- [x] MongoDB references & populate

### Frontend Complete
- [x] Landing page
- [x] Register/Login pages
- [x] Dashboard with stats
- [x] Skills marketplace with filters
- [x] Profile page with edit
- [x] Image upload UI
- [x] Zustand state management
- [x] Protected routes
- [x] Responsive design
- [x] Loading states
- [x] Empty states

### Features Working
- [x] User registration & login
- [x] Profile management
- [x] Skill creation
- [x] Skill editing (own only)
- [x] Skill deletion (own only)
- [x] Search by keyword
- [x] Filter by category
- [x] Filter by level
- [x] Image upload to cloud
- [x] Real-time UI updates

---

## 🚀 Quick Test Commands

### Backend
```bash
cd backend
npm install
npm run dev
# Visit: http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Visit: http://localhost:5173
```

### Test API with curl
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Get skills (public)
curl http://localhost:5000/api/skills

# Get skills with filter
curl "http://localhost:5000/api/skills?category=Programming&level=Beginner"
```

---

## 🎯 What You've Built

### Real Backend Engineering
- Clean MVC architecture
- RESTful API design
- JWT authentication
- Role-based access control
- File upload handling
- Cloud storage integration
- Database indexing
- Query optimization

### Real Frontend Engineering
- Component-based architecture
- State management (Zustand)
- API integration
- Form handling
- File uploads
- Real-time filtering
- Protected routing
- Responsive UI

---

## 🔥 Your Platform Now Has

✅ User authentication system
✅ Profile management
✅ Skill marketplace
✅ Search & filtering
✅ Cloud image storage
✅ Credit system foundation
✅ Rating system foundation
✅ Session booking foundation

**Week 2 Complete! Ready for Week 3: Credit System & Booking** 🚀
