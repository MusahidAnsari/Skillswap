> **Deprecated:** Email OTP verification has been removed. Registration and login no longer send or require verification emails; do not follow the setup steps below.

# 🔧 Enable Email OTP - Step by Step

## ⚡ Quick Setup (5 Minutes)

### Step 1: Get Gmail App Password

1. **Open this link:** https://myaccount.google.com/apppasswords
   - Sign in with your Gmail account

2. **If you see "App passwords":**
   - Click "Select app" → Choose "Mail"
   - Click "Select device" → Choose "Other (Custom name)"
   - Type: "SkillSwap"
   - Click "Generate"
   - **COPY the 16-character password** (example: `abcd efgh ijkl mnop`)

3. **If you DON'T see "App passwords":**
   - First enable 2-Step Verification: https://myaccount.google.com/signinoptions/two-step-verification
   - Follow the setup
   - Then go back to step 1

### Step 2: Update .env File

Open this file: `backend/.env`

Replace these lines:
```env
EMAIL_USER=
EMAIL_PASSWORD=
```

With your actual credentials:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

**Example:**
```env
EMAIL_USER=john.doe@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

### Step 3: Restart Backend

```bash
# Stop backend (Ctrl+C)
# Then restart:
cd backend
npm run dev
```

### Step 4: Test It!

1. Go to http://localhost:5173
2. Click "Sign Up"
3. Fill the form with YOUR email
4. Click "Register"
5. **Check your email inbox** (or spam folder)
6. Copy the 6-digit OTP
7. Enter OTP on verification page
8. Done! ✅

---

## 🐛 Troubleshooting

### "Failed to send verification email"

**Problem:** Email credentials not set or incorrect

**Solution:**
1. Check `EMAIL_USER` is your full Gmail address
2. Check `EMAIL_PASSWORD` is the 16-character app password (NOT your Gmail password)
3. Remove any spaces from the password
4. Restart backend server

### "User already exists"

**Solution:** Database was cleared. Try a different email or run:
```bash
cd backend
node clearUsers.js
```

### Email not received

**Check:**
1. Spam/Junk folder
2. Email address is correct
3. Backend console for errors
4. Gmail App Password is correct

---

## 📧 What You'll Receive

**Email Subject:** Verify Your Email - SkillSwap

**Email Content:**
```
Welcome to SkillSwap, [Your Name]!

Thank you for registering. Please verify your email address.

[Large 6-digit OTP]

This OTP is valid for 10 minutes.
```

---

## ✅ Checklist

- [ ] Got Gmail App Password (16 characters)
- [ ] Updated `EMAIL_USER` in .env
- [ ] Updated `EMAIL_PASSWORD` in .env
- [ ] Restarted backend server
- [ ] Registered with real email
- [ ] Received OTP email
- [ ] Verified successfully

---

## 🎯 Your .env Should Look Like:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development

# Email Configuration
EMAIL_USER=your-actual-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password

# Other configs...
```

---

## 🚀 After Setup

**Registration Flow:**
1. User registers → OTP sent to email
2. User enters OTP → Account verified
3. User can login

**Login Flow:**
1. Unverified user → Redirected to OTP page
2. Verified user → Login successful

---

**Need help? Check backend console for error messages!**
