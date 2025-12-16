const express = require('express');
const router = express.Router();
const {
  createCampaign,
  getAllCampaigns,
  getCampaignByName,
  getCampaignsByType,
  updateCampaign,
  deleteCampaign
} = require('../controllers/campaignController');

router.post('/', createCampaign);
router.get('/', getAllCampaigns);
router.get('/type/:type', getCampaignsByType); // by type like oldage
router.get('/:name', getCampaignByName);
router.put('/:name', updateCampaign); // update by campaign name
router.delete('/:name', deleteCampaign); // delete by campaign name

module.exports = router;
