const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { sendOTP } = require('../utils/emailService');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Check if email is configured
    const emailConfigured = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;
    
    if (emailConfigured) {
      // OTP flow
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      
      const user = await User.create({ 
        name, 
        email, 
        password,
        otp,
        otpExpires: Date.now() + 10 * 60 * 1000,
        isVerified: false
      });
      
      const emailSent = await sendOTP(email, otp, name);
      
      if (!emailSent) {
        return res.status(500).json({ message: 'Failed to send verification email. Please try again.' });
      }
      
      res.status(201).json({
        message: 'Registration successful! Please check your email for OTP verification.',
        email: user.email,
        userId: user._id,
        requiresOTP: true
      });
    } else {
      // Direct registration (no OTP)
      const user = await User.create({ 
        name, 
        email, 
        password,
        isVerified: true
      });
      
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        credits: user.credits,
        isVerified: user.isVerified,
        token: generateToken(user._id),
        requiresOTP: false
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }
    
    // Validate OTP format (6 digits)
    const otpRegex = /^[0-9]{6}$/;
    if (!otpRegex.test(otp)) {
      return res.status(400).json({ message: 'Invalid OTP format' });
    }
    
    const user = await User.findOne({ 
      email, 
      isVerified: false,
      otpExpires: { $gt: Date.now() } 
    });
    
    if (!user) {
      return res.status(400).json({ message: 'User not found or OTP expired' });
    }
    
    // Check if too many attempts
    if (user.otpAttempts >= 5) {
      return res.status(429).json({ 
        message: 'Too many failed attempts. Please request a new OTP.',
        requiresNewOTP: true 
      });
    }
    
    // Check if OTP matches
    if (user.otp !== otp) {
      user.otpAttempts = (user.otpAttempts || 0) + 1;
      await user.save();
      
      const remainingAttempts = 5 - user.otpAttempts;
      return res.status(400).json({ 
        message: `Invalid OTP. ${remainingAttempts} attempts remaining.` 
      });
    }
    
    // OTP is correct, verify user and clear OTP
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    user.otpAttempts = 0;
    await user.save();
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      credits: user.credits,
      isVerified: user.isVerified,
      token: generateToken(user._id),
      message: 'Email verified successfully!'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    
    const user = await User.findOne({ email, isVerified: false });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found or already verified' });
    }
    
    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000;
    user.otpAttempts = 0; // Reset attempts counter
    await user.save();
    
    // Send OTP email
    const emailSent = await sendOTP(email, otp, user.name);
    
    if (!emailSent) {
      return res.status(500).json({ message: 'Failed to send verification email. Please try again.' });
    }
    
    res.json({ message: 'OTP resent successfully! Please check your email.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Check if email verification is enabled and user is not verified
    const emailConfigured = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;
    
    if (emailConfigured && !user.isVerified) {
      return res.status(403).json({ 
        message: 'Please verify your email first',
        requiresVerification: true,
        email: user.email
      });
    }
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      credits: user.credits,
      isVerified: user.isVerified,
      onboardingCompleted: user.onboardingCompleted,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('skillsOffered')
      .populate('skillsWanted')
      .select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const completeOnboarding = async (req, res) => {
  try {
    const { dateOfBirth, bio, availability, languages, skillsToLearn, skillsToTeach } = req.body;
    
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Update user info
    user.dateOfBirth = dateOfBirth;
    user.bio = bio || '';
    user.availability = availability || 'Flexible';
    user.languages = languages || [];
    user.onboardingCompleted = true;
    
    // Create skills to teach
    if (skillsToTeach && skillsToTeach.length > 0) {
      const Skill = require('../models/Skill');
      for (const skillData of skillsToTeach) {
        const skill = await Skill.create({
          title: skillData.title,
          category: skillData.category,
          description: skillData.description || `I can teach ${skillData.title}`,
          level: skillData.level || 'Intermediate',
          createdBy: user._id
        });
        user.skillsOffered.push(skill._id);
      }
    }
    
    // Add skills to learn (as wanted skills)
    if (skillsToLearn && skillsToLearn.length > 0) {
      const Skill = require('../models/Skill');
      for (const skillData of skillsToLearn) {
        // Find existing skill or create placeholder
        let skill = await Skill.findOne({ title: skillData.title });
        if (!skill) {
          skill = await Skill.create({
            title: skillData.title,
            category: skillData.category,
            description: `Looking to learn ${skillData.title}`,
            level: skillData.level || 'Beginner',
            createdBy: user._id
          });
        }
        user.skillsWanted.push(skill._id);
      }
    }
    
    await user.save();
    
    const updatedUser = await User.findById(user._id)
      .populate('skillsOffered')
      .populate('skillsWanted')
      .select('-password');
    
    res.json({
      message: 'Onboarding completed successfully!',
      user: updatedUser
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, verifyOTP, resendOTP, login, getProfile, completeOnboarding };
