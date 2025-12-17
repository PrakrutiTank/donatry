const Campaign = require('../models/Campaign');
const path = require('path');

// Create campaign
const createCampaign = async (req, res) => {
  try{
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    if(!req.files || !req.files.image)
      {return res.status(400).send("No image uploaded");}
    const imageFile=req.files.image;
    const uploadPath = path.join(__dirname, '../uploads', imageFile.name);
    await imageFile.mv(uploadPath);

    const campaign = await Campaign.create({
      name: req.body.name,
      description: req.body.description,
      targetAmount: req.body.targetAmount,
      campaignType: req.body.campaignType,
      image: '/uploads/' + imageFile.name, // save path in DB
    });

    res.status(201).json({message:'Campagin created successfully!',campaign});    
  }
  catch (err){
    console.error(err);
    res.status(500).json({message:'server error'});
  }
  // try {
  //   const { name, description, targetAmount, campaignType, image } = req.body;
  //   const existing = await Campaign.findOne({ name });
  //   if (existing) return res.status(400).json({ message: 'Campaign already exists' });

  //   const campaign = new Campaign({ name, description, imageUrl, targetAmount, campaignType });
  //   await campaign.save();
  //   res.status(201).json({ message: 'Campaign created successfully!', campaign });
  // } catch (err) {
  //   console.error(err);
  //   res.status(500).json({ message: 'Server error' });
  // }
};

// Get all campaigns
const getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.status(200).json(campaigns);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching campaigns' });
  }
};

// Get campaigns by type
const getCampaignsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const campaigns = await Campaign.find({ campaignType: type });
    res.status(200).json(campaigns);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching by type' });
  }
};

// Get one campaign
const getCampaignByName = async (req, res) => {
  try {
    const campaign = await Campaign.findOne({ name: req.params.name });
    if (!campaign) return res.status(404).json({ message: 'Not found' });
    res.status(200).json(campaign);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching campaign' });
  }
};

// Update campaign
const updateCampaign = async (req, res) => {
  try {
    const { name } = req.params;
    const updated = await Campaign.findOneAndUpdate({ name }, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Updated successfully', campaign: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error updating campaign' });
  }
};

// Delete campaign
const deleteCampaign = async (req, res) => {
  try {
    const { name } = req.params;
    const deleted = await Campaign.findOneAndDelete({ name });
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting campaign' });
  }
};

module.exports = {
  createCampaign,
  getAllCampaigns,
  getCampaignByName,
  getCampaignsByType,
  updateCampaign,
  deleteCampaign
};
