const User = require('../models/User');
const jwt = require('jsonwebtoken');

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
    
    const user = await User.create({
      name,
      email,
      password
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      credits: user.credits,
      token: generateToken(user._id)
    });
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
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      credits: user.credits,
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

module.exports = { register, login, getProfile, completeOnboarding };
