const Skill = require('../models/Skill');
const User = require('../models/User');

const createSkill = async (req, res) => {
  try {
    const { title, category, description, level, type } = req.body;
    
    const skill = await Skill.create({
      title,
      category,
      description,
      level,
      createdBy: req.user._id
    });
    
    if (type === 'offer') {
      await User.findByIdAndUpdate(req.user._id, { $push: { skillsOffered: skill._id } });
    } else {
      await User.findByIdAndUpdate(req.user._id, { $push: { skillsWanted: skill._id } });
    }
    
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSkills = async (req, res) => {
  try {
    const { category, level, search, page = 1, limit = 10 } = req.query;
    const { paginate, paginatedResponse } = require('../utils/pagination');
    const { skip, limit: pageLimit } = paginate(page, limit);
    
    let query = {};
    
    if (category) query.category = category;
    if (level) query.level = level;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const skills = await Skill.find(query)
      .populate('createdBy', 'name email rating')
      .sort('-createdAt')
      .skip(skip)
      .limit(pageLimit);
      
    const total = await Skill.countDocuments(query);
    
    res.json(paginatedResponse(skills, page, pageLimit, total));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('createdBy', 'name email rating bio');
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    
    if (skill.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this skill' });
    }
    
    const { title, category, description, level } = req.body;
    
    skill.title = title || skill.title;
    skill.category = category || skill.category;
    skill.description = description || skill.description;
    skill.level = level || skill.level;
    
    await skill.save();
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    
    if (skill.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this skill' });
    }
    
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { skillsOffered: skill._id, skillsWanted: skill._id }
    });
    
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createSkill, getSkills, getSkillById, updateSkill, deleteSkill };
