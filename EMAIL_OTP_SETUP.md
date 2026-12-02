> **Deprecated:** Email OTP verification has been removed. Registration and login no longer send or require verification emails; do not follow the setup steps below.

# 📧 Email OTP Verification - Setup Guide

## ✅ Feature Added Successfully!

Email OTP verification has been added to your SkillSwap platform. Users must verify their email before accessing the platform.

---

## 🔧 Setup Instructions

### Step 1: Get Gmail App Password

1. **Go to Google Account Settings:**
   - Visit: https://myaccount.google.com/security
   - Sign in with your Gmail account

2. **Enable 2-Step Verification:**
   - Click "2-Step Verification"
   - Follow the setup process
   - This is required for App Passwords

3. **Create App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Select app: "Mail"
   - Select device: "Other (Custom name)"
   - Enter name: "SkillSwap"
   - Click "Generate"
   - **Copy the 16-character password** (e.g., `abcd efgh ijkl mnop`)

---

### Step 2: Update Backend .env File

Open `backend/.env` and add:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

**Replace with your actual:**
- `EMAIL_USER`: Your Gmail address
- `EMAIL_PASSWORD`: The 16-character app password created for the same Gmail account. Grouping spaces are removed automatically.

Restart the backend after changing `backend/.env`.

---

### Step 3: Test Locally

```bash
# Start backend
cd backend
npm run dev

# Start frontend (new terminal)
cd frontend
npm run dev
```

**Test the flow:**
1. Go to http://localhost:5173
2. Click "Sign Up"
3. Fill registration form
4. Check your email for OTP
5. Enter OTP on verification page
6. Login successfully!

---

## 🌐 For Production (Render)

Add environment variables in Render dashboard:

1. Go to your backend service on Render
2. Click "Environment"
3. Add:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```
4. Click "Save Changes"
5. Render will auto-redeploy

---

## 📋 How It Works

### Registration Flow:
```
1. User fills registration form
   ↓
2. Backend generates 6-digit OTP
   ↓
3. OTP saved to database (expires in 10 min)
   ↓
4. Email sent to user with OTP
   ↓
5. User redirected to verification page
   ↓
6. User enters OTP
   ↓
7. Backend verifies OTP
   ↓
8. Account activated → User logged in
```

### Login Flow:
```
1. User enters email/password
   ↓
2. Backend checks if verified
   ↓
3. If NOT verified → Redirect to OTP page
   ↓
4. If verified → Login successful
```

---

## 🎯 New API Endpoints

### POST /api/auth/register
**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Registration successful! Please check your email for OTP verification.",
  "email": "john@example.com",
  "userId": "..."
}
```

### POST /api/auth/verify-otp
**Request:**
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "credits": 5,
  "isVerified": true,
  "token": "...",
  "message": "Email verified successfully!"
}
```

### POST /api/auth/resend-otp
**Request:**
```json
{
  "email": "john@example.com"
}
```

**Response:**
```json
{
  "message": "OTP resent successfully! Please check your email."
}
```

---

## 🎨 Frontend Changes

### New Page: VerifyOTP.jsx
- Clean OTP input interface
- 6-digit OTP entry
- Resend OTP button (60s cooldown)
- Auto-redirect after verification

### Updated Pages:
- **Register.jsx**: Redirects to OTP verification
- **Login.jsx**: Checks if user is verified
- **App.jsx**: Added `/verify-otp` route

---

## 🔒 Security Features

✅ **OTP Expiration**: 10 minutes
✅ **6-digit Random OTP**: Secure generation
✅ **Email Verification Required**: Can't login without verification
✅ **Resend Cooldown**: 60 seconds between resends
✅ **Encrypted Passwords**: bcrypt hashing

---

## 📧 Email Template

Users receive a professional email with:
- Welcome message
- Large, centered OTP
- Expiration time (10 minutes)
- SkillSwap branding

---

## 🐛 Troubleshooting

### Email Not Sending

**Problem:** "Failed to send verification email"

**Solutions:**
1. Check `EMAIL_USER` and `EMAIL_PASSWORD` in .env
2. Verify the app password belongs to the same Gmail account as `EMAIL_USER`; it must be an App Password, not the normal account password
3. If Gmail reports `535` or `EAUTH`, generate a new App Password and update `EMAIL_PASSWORD`
4. Ensure 2-Step Verification is enabled and restart the backend after changing `.env`
5. Check backend console for errors

### OTP Invalid

**Problem:** "Invalid or expired OTP"

**Solutions:**
1. Check if OTP expired (10 minutes)
2. Request new OTP using "Resend"
3. Verify email address is correct

### Can't Login

**Problem:** "Please verify your email first"

**Solution:**
- Go to verification page
- Enter OTP from email
- Or request new OTP

---

## 💡 Tips

### For Development:
- Use a test Gmail account
- Check spam folder for OTP emails
- OTP expires in 10 minutes

### For Production:
- Use company email domain (optional)
- Consider using SendGrid/AWS SES for better deliverability
- Monitor email sending logs

---

## 🔄 Alternative Email Services

### Using SendGrid (Recommended for Production):
```bash
npm install @sendgrid/mail
```

```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

await sgMail.send({
  to: email,
  from: 'noreply@yourdomain.com',
  subject: 'Verify Your Email',
  html: `Your OTP: ${otp}`
});
```

### Using AWS SES:
```bash
npm install @aws-sdk/client-ses
```

---

## ✅ Testing Checklist

- [ ] Backend starts without errors
- [ ] Email credentials configured
- [ ] Can register new user
- [ ] OTP email received
- [ ] Can verify OTP
- [ ] Can login after verification
- [ ] Can't login without verification
- [ ] Can resend OTP
- [ ] OTP expires after 10 minutes

---

## 📝 Summary

**What Changed:**
- ✅ Added nodemailer package
- ✅ Created email service
- ✅ Updated User model (added isVerified, otp, otpExpires)
- ✅ Updated auth controller (register, verifyOTP, resendOTP, login)
- ✅ Added new API routes
- ✅ Created VerifyOTP page
- ✅ Updated Register and Login pages
- ✅ Added route to App.jsx

**Works in:**
- ✅ Local development (localhost)
- ✅ Production (Render + Netlify)

---

**🎉 Email OTP verification is now live! Users must verify their email to access SkillSwap.**
