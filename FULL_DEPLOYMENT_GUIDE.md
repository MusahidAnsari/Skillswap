# 🚀 Complete Deployment Guide - SkillSwap

## Step 1: Setup MongoDB Atlas (Free Database)

### 1.1 Create MongoDB Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Choose **FREE** M0 tier
4. Select cloud provider (AWS recommended)
5. Choose region closest to you
6. Click "Create Cluster" (takes 3-5 minutes)

### 1.2 Setup Database Access
1. Click "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `skillswap`
5. Password: Click "Autogenerate Secure Password" (SAVE THIS!)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### 1.3 Setup Network Access
1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### 1.4 Get Connection String
1. Click "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://skillswap:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name: `mongodb+srv://skillswap:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/skillswap?retryWrites=true&w=majority`

---

## Step 2: Deploy Backend to Render (Free)

### 2.1 Create Render Account
1. Go to https://render.com
2. Sign up with GitHub (recommended)

### 2.2 Push Code to GitHub (if not already)
```bash
cd "c:\Users\sumit\Desktop\Barter System 2.0"
git init
git add .
git commit -m "Initial commit"
# Create repo on GitHub, then:
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2.3 Deploy Backend on Render
1. Go to https://dashboard.render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `skillswap-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

### 2.4 Add Environment Variables
Click "Advanced" → "Add Environment Variable":

```
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://skillswap:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/skillswap?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_to_random_string
GROQ_API_KEY=your_groq_api_key_here
```

5. Click "Create Web Service"
6. Wait 5-10 minutes for deployment
7. Copy your backend URL (e.g., `https://skillswap-backend.onrender.com`)

---

## Step 3: Update Frontend API URL

### 3.1 Update API Configuration
Open `frontend/src/services/api.js` and update:

```javascript
const API = axios.create({
  baseURL: 'https://YOUR-BACKEND-URL.onrender.com/api',
  // Replace with your actual Render backend URL
});
```

### 3.2 Update CORS in Backend
Open `backend/server.js` and update CORS:

```javascript
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'https://YOUR-NETLIFY-URL.netlify.app'],
    credentials: true
  }
});

app.use(cors({
  origin: ['http://localhost:5173', 'https://YOUR-NETLIFY-URL.netlify.app'],
  credentials: true
}));
```

---

## Step 4: Deploy Frontend to Netlify

### 4.1 Build Frontend
```bash
cd frontend
npm run build
```

### 4.2 Deploy to Netlify
1. Go to https://app.netlify.com/drop
2. Drag the `frontend/dist` folder
3. Wait for deployment
4. Copy your Netlify URL (e.g., `https://your-app.netlify.app`)

### 4.3 Update Backend CORS (if needed)
Go back to Render dashboard:
1. Click your backend service
2. Go to "Environment"
3. Add your Netlify URL to allowed origins
4. Redeploy backend

---

## Step 5: Test Your Deployment

### 5.1 Test Checklist
- [ ] Visit your Netlify URL
- [ ] Landing page loads with animations
- [ ] Click "Sign Up" and register
- [ ] Login works
- [ ] Dashboard shows your profile
- [ ] Can create a skill
- [ ] Can view skills marketplace
- [ ] AI assistant works (if Groq key is valid)

---

## 🎉 You're Live!

**Frontend**: https://your-app.netlify.app
**Backend**: https://skillswap-backend.onrender.com

---

## 🐛 Troubleshooting

### Backend won't start
- Check Render logs for errors
- Verify MongoDB connection string
- Ensure all environment variables are set

### Frontend can't connect to backend
- Check browser console for CORS errors
- Verify API URL in `frontend/src/services/api.js`
- Update CORS settings in backend

### Database connection fails
- Verify MongoDB Atlas IP whitelist (0.0.0.0/0)
- Check username/password in connection string
- Ensure database user has correct permissions

---

## 💰 Cost Breakdown

- **MongoDB Atlas**: FREE (512MB storage)
- **Render Backend**: FREE (750 hours/month, sleeps after 15min inactivity)
- **Netlify Frontend**: FREE (100GB bandwidth/month)

**Total: $0/month** 🎉

---

## ⚡ Performance Notes

**Render Free Tier**:
- Backend sleeps after 15 minutes of inactivity
- First request after sleep takes 30-60 seconds to wake up
- Subsequent requests are fast

**Solution**: Upgrade to paid tier ($7/month) for always-on backend

---

## 🔒 Security Checklist

- [ ] Change JWT_SECRET to random string
- [ ] Don't commit .env files to GitHub
- [ ] Use strong MongoDB password
- [ ] Enable MongoDB IP whitelist in production
- [ ] Add rate limiting (already configured)
- [ ] Use HTTPS only (Netlify/Render provide this)

---

## 📝 Quick Commands Reference

```bash
# Build frontend
cd frontend && npm run build

# Test backend locally
cd backend && npm run dev

# Deploy frontend (after build)
# Drag dist folder to netlify.com/drop

# Check backend logs
# Go to Render dashboard → Your service → Logs
```

---

**Need help? Check the logs in Render dashboard for backend errors!**