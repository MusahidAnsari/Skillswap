const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String, default: '' },
  profileImage: { type: String, default: '' },
  dateOfBirth: { type: Date },
  availability: { type: String, enum: ['Weekdays', 'Weekends', 'Flexible', 'Anytime'], default: 'Flexible' },
  languages: [{ type: String }],
  skillsOffered: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  skillsWanted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
  credits: { type: Number, default: 100 },
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 },
  totalSessions: { type: Number, default: 0 },
  achievements: [{ 
    badge: { type: String },
    earnedAt: { type: Date, default: Date.now }
  }],
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  lastActive: { type: Date, default: Date.now },
  isVerified: { type: Boolean, default: false },
  onboardingCompleted: { type: Boolean, default: false },
  otp: { type: String },
  otpExpires: { type: Date },
  otpAttempts: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Performance indexes
userSchema.index({ rating: -1 });
userSchema.index({ lastActive: -1 });
userSchema.index({ 'skillsOffered': 1 });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
