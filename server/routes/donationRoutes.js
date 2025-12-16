const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');

// POST /api/donations — Add a new donation and update campaign totalRaised
router.post('/', async (req, res) => {
  try {
    const { labelName, amount, message, campaignName } = req.body;

    if (!labelName || !amount || !campaignName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Save the donation
    const donation = new Donation({ labelName, amount, message, campaignName });
    await donation.save();

    // Update the campaign's totalRaised
    const campaign = await Campaign.findOne({ name: campaignName });
    if (!campaign) {
      return res.status(404).json({ message: 'Campaign not found' });
    }

    campaign.totalRaised += Number(amount);
    await campaign.save();

    res.status(201).json({ message: 'Donation successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/donations — Get all donations
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch donations' });
  }
});

// GET /api/donations/:campaignName — Get donations for a specific campaign
router.get('/:campaignName', async (req, res) => {
  try {
    const { campaignName } = req.params;
    const donations = await Donation.find({ campaignName }).sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch donations for campaign' });
  }
});

module.exports = router;
