const mongoose = require('mongoose');

// Set index for automatic session expiration
const autoExpire = (doc) => {
  // Calculate expiration time (24 hours from creation)
  const sessionExpiry = new Date(doc.createdAt);
  sessionExpiry.setHours(sessionExpiry.getHours() + 24);
  doc.__expiresAt = sessionExpiry;
};

// Pre-save middleware to set expiration
const sessionSchema = new mongoose.Schema({
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  learner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skill: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
  scheduledTime: { type: Date, required: true },
  duration: { type: Number, default: 60 },
  status: { 
    type: String, 
    enum: ['pending', 'accepted', 'rejected', 'cancelled', 'completed'], 
    default: 'pending' 
  },
  creditCost: { type: Number, default: 1 },
  isRated: { type: Boolean, default: false },
  rating: { type: Number, min: 1, max: 5 },
  feedback: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

sessionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Set expiration if this is a new session
  if (this.isNew) {
    const sessionExpiry = new Date(this.createdAt);
    sessionExpiry.setHours(sessionExpiry.getHours() + 24);
    this.__expiresAt = sessionExpiry;
  }
  
  next();
});

// Compound index for querying and automatic expiration
const sessionIndexes = [
  { scheduledTime: 1, status: 1 }
];

// TTL index for automatic cleanup of expired sessions
// This will automatically delete documents 24 hours after their __expiresAt field
const createIndexes = async () => {
  try {
    await Session.collection.createIndex({ '__expiresAt': 1 }, { expireAfterSeconds: 0 });
    console.log('Session expiration index created successfully');
  } catch (error) {
    console.error('Error creating session expiration index:', error.message);
  }
};

// Initialize TTL index when schema is compiled
sessionSchema.post('init', (doc) => {
  // Auto-expire sessions that are 24 hours old
  if (doc.createdAt) {
    const now = new Date();
    const expiryTime = new Date(doc.createdAt);
    expiryTime.setHours(expiryTime.getHours() + 24);
    
    if (now >= expiryTime && doc.status === 'pending') {
      // Auto-cancel expired pending sessions
      doc.status = 'cancelled';
      doc.save().catch(err => console.error('Error updating expired session:', err));
    }
  }
});

sessionSchema.indexes().push(...sessionIndexes);

const Session = mongoose.model('Session', sessionSchema);

// Initialize TTL index after model compilation
createIndexes().catch(console.error);

module.exports = Session;
