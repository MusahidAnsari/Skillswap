# 🚀 Netlify Deployment Guide for SkillSwap

## Common Netlify Deployment Issues & Solutions

### Issue 1: 404 on Page Refresh (FIXED ✅)
**Problem:** Routes work initially but show 404 when refreshing
**Solution:** Added `netlify.toml` and `_redirects` file

### Issue 2: API Connection Failed
**Problem:** Frontend can't connect to backend
**Solution:** Update API URL to production backend

### Issue 3: Build Fails
**Problem:** Build errors during deployment
**Solution:** Check build settings and dependencies

---

## 📋 Step-by-Step Deployment

### Step 1: Deploy Backend First

**Recommended Platforms:**
- Render (easiest)
- Railway
- Heroku
- AWS

**Example with Render:**
1. Go to [render.com](https://render.com)
2. Sign up/Login
3. Click "New +" → "Web Service"
4. Connect your GitHub repo
5. Configure:
   - **Name:** skillswap-backend
   - **Root Directory:** backend
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add Environment Variables:
   ```
   MONGO_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key
   NODE_ENV=production
   PORT=5000
   ```
7. Click "Create Web Service"
8. **Copy your backend URL** (e.g., `https://skillswap-backend.onrender.com`)

---

### Step 2: Deploy Frontend to Netlify

#### Option A: Deploy via Netlify UI (Easiest)

1. **Build Locally First:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Go to [netlify.com](https://netlify.com)**
   - Sign up/Login
   - Click "Add new site" → "Deploy manually"

3. **Drag & Drop:**
   - Drag the `frontend/dist` folder to Netlify
   - Wait for deployment

4. **Configure Environment Variables:**
   - Go to Site settings → Environment variables
   - Add:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com/api
     ```

5. **Redeploy:**
   - Go to Deploys → Trigger deploy → Deploy site

#### Option B: Deploy via Git (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository

3. **Configure Build Settings:**
   ```
   Base directory: frontend
   Build command: npm run build
   Publish directory: frontend/dist
   ```

4. **Add Environment Variables:**
   - Click "Show advanced"
   - Add environment variable:
     ```
     Key: VITE_API_URL
     Value: https://your-backend-url.onrender.com/api
     ```

5. **Deploy:**
   - Click "Deploy site"
   - Wait for build to complete

---

## 🔧 Configuration Files (Already Created)

### 1. netlify.toml
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
**Purpose:** Fixes React Router 404 errors

### 2. public/_redirects
```
/*    /index.html   200
```
**Purpose:** Backup redirect rule

### 3. Updated api.js
```javascript
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});
```
**Purpose:** Uses environment variable for API URL

---

## ⚙️ Environment Variables

### Frontend (.env for local, Netlify UI for production)
```env
VITE_API_URL=https://your-backend-url.com/api
```

### Backend (Render/Railway/Heroku)
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/skillswap
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
NODE_ENV=production
PORT=5000
```

---

## 🐛 Troubleshooting

### Build Fails on Netlify

**Error: "Command failed with exit code 1"**
```bash
# Solution: Check build logs
# Common fixes:
1. Ensure all dependencies in package.json
2. Remove package-lock.json and reinstall
3. Check Node version compatibility
```

**Fix:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Connection Issues

**Error: "Network Error" or "CORS Error"**

**Solution 1: Update Backend CORS**
```javascript
// backend/server.js
app.use(cors({
  origin: ['https://your-netlify-site.netlify.app'],
  credentials: true
}));
```

**Solution 2: Check API URL**
- Verify `VITE_API_URL` in Netlify environment variables
- Ensure backend is deployed and running
- Test backend URL in browser: `https://your-backend.com/api`

### Socket.IO Not Connecting

**Update Socket Context:**
```javascript
// frontend/src/context/SocketContext.jsx
const newSocket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');
```

### 404 on Page Refresh

**Already Fixed!** ✅
- `netlify.toml` handles this
- `_redirects` is backup

---

## ✅ Deployment Checklist

### Before Deployment:
- [ ] Backend deployed and running
- [ ] MongoDB Atlas configured
- [ ] Backend URL copied
- [ ] Environment variables ready
- [ ] Build succeeds locally (`npm run build`)

### During Deployment:
- [ ] Repository pushed to GitHub
- [ ] Netlify connected to repo
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Build succeeds on Netlify

### After Deployment:
- [ ] Site loads correctly
- [ ] Can register new user
- [ ] Can login
- [ ] API calls work
- [ ] Dark mode works
- [ ] All routes accessible

---

## 🚀 Quick Deploy Commands

### Local Build Test:
```bash
cd frontend
npm run build
npm run preview
```

### Deploy to Netlify CLI:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd frontend
netlify deploy --prod
```

---

## 📊 Expected Build Output

```
✓ building...
✓ built in 15.23s
✓ 150 modules transformed.
dist/index.html                   0.45 kB
dist/assets/index-abc123.css     12.34 kB
dist/assets/index-xyz789.js     234.56 kB
```

---

## 🔗 Important URLs

After deployment, you'll have:
- **Frontend:** `https://your-site.netlify.app`
- **Backend:** `https://your-backend.onrender.com`
- **API:** `https://your-backend.onrender.com/api`

---

## 💡 Pro Tips

1. **Use Custom Domain:**
   - Netlify: Site settings → Domain management
   - Add your custom domain

2. **Enable HTTPS:**
   - Automatically enabled on Netlify
   - Ensure backend also uses HTTPS

3. **Monitor Performance:**
   - Netlify Analytics
   - Backend logs on Render/Railway

4. **Set Up CI/CD:**
   - Auto-deploy on git push
   - Already configured with Git deployment

---

## 🆘 Still Having Issues?

### Check These:

1. **Build Logs:**
   - Netlify: Deploys → Click on deploy → View logs
   - Look for specific error messages

2. **Browser Console:**
   - Open DevTools (F12)
   - Check Console for errors
   - Check Network tab for failed requests

3. **Backend Status:**
   - Visit backend URL in browser
   - Should see: `{"message": "SkillSwap API is running"}`

4. **Environment Variables:**
   - Netlify: Site settings → Environment variables
   - Verify `VITE_API_URL` is set correctly

---

## 📞 Common Error Messages

### "Failed to fetch"
**Cause:** Backend not accessible
**Fix:** Check backend URL and CORS settings

### "404 Not Found"
**Cause:** React Router issue
**Fix:** Already fixed with netlify.toml

### "Build failed"
**Cause:** Missing dependencies or build errors
**Fix:** Run `npm run build` locally to see errors

### "CORS Error"
**Cause:** Backend not allowing frontend origin
**Fix:** Update CORS in backend to include Netlify URL

---

## ✨ Success!

Once deployed, your SkillSwap platform will be live at:
```
https://your-site.netlify.app
```

Test by:
1. Registering a new account
2. Adding a skill
3. Booking a session
4. Testing all features

---

**Need more help? Check the main documentation or Netlify support.**

**Happy Deploying! 🎉**
