const Donation = require('../models/Donation');

// @desc   Create a new donation
// @route  POST /api/donations
const createDonation = async (req, res) => {
  try {
    const { labelName, amount, message, campaignName } = req.body;

    const donation = new Donation({
      labelName,
      amount,
      message,
      campaignName
    });

    await donation.save();

    res.status(201).json({ message: 'Donation recorded successfully!', donation });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while recording donation' });
  }
};

// @desc   Get all public donations
// @route  GET /api/donations
const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 }); // newest first
    res.status(200).json(donations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching donations' });
  }
};

module.exports = { createDonation, getAllDonations };
