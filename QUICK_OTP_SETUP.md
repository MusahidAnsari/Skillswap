> **Deprecated:** Email OTP verification has been removed. Registration and login no longer send or require verification emails; do not follow the setup steps below.

# ⚡ QUICK START - Enable OTP in 3 Steps

## Step 1: Get App Password (2 minutes)

**Go to:** https://myaccount.google.com/apppasswords

**Do this:**
```
1. Sign in with Gmail
2. Select app: "Mail"
3. Select device: "Other" → Type "SkillSwap"
4. Click "Generate"
5. COPY the password (looks like: abcd efgh ijkl mnop)
```

**Don't see "App passwords"?**
- Enable 2-Step Verification first: https://myaccount.google.com/signinoptions/two-step-verification

---

## Step 2: Update .env File (30 seconds)

**Open:** `backend/.env`

**Add your credentials:**
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

Use a Gmail App Password generated for the same account as `EMAIL_USER` (not your regular Gmail password). Grouping spaces are removed automatically.

**Save the file!**

---

## Step 3: Restart Backend (10 seconds)

```bash
# Press Ctrl+C to stop backend
# Then run:
cd backend
npm run dev
```

---

## ✅ Test It Now!

1. Go to: http://localhost:5173
2. Register with YOUR email
3. Check email for OTP
4. Enter OTP
5. Done! 🎉

---

## 🎯 Example .env:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development

EMAIL_USER=john.doe@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop

GROQ_API_KEY=your_groq_api_key_here
```

---

## 📧 You'll Receive:

**Subject:** Verify Your Email - SkillSwap

**Body:**
```
Welcome to SkillSwap!

Your OTP: 123456

Valid for 10 minutes.
```

---

**That's it! OTP will work after these 3 steps!** 🚀
