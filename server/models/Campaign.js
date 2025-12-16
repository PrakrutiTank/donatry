const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  imageUrl: { type: String},
  targetAmount: { type: Number, required: true },
  campaignType: { type: String, default: 'onedayevent'}, // e.g. 'oldage', 'orphanage'
  totalRaised: { type: Number, default: 0 },       // ✅ Add this line
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Campaign', campaignSchema);
