const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reviewee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  feedback: { type: String, default: '' }
}, { timestamps: true });

ratingSchema.index({ session: 1 }, { unique: true });
ratingSchema.index({ reviewee: 1 });

module.exports = mongoose.model('Rating', ratingSchema);
