const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
    labelName: { type: String, required: true },
    amount: { type: Number, required: true },
    message: { type: String },
    campaignName: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Donation', donationSchema);
