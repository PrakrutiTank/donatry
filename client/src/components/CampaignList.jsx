import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CampaignList = ({ onSelect }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/campaigns');
        setCampaigns(res.data);
      } catch (err) {
        console.error('Error fetching campaigns:', err);
      }
    };
    fetchCampaigns();
  }, []);

  const filtered = filter === 'all' ? campaigns : campaigns.filter(c => c.campaignType === filter);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Active Campaigns</h2>

      <div className="d-flex justify-content-center mb-3">
        {['all', 'oldage', 'orphanage', 'onedayevent', 'poorpeople'].map(type => (
          <button
            key={type}
            className={`btn btn-${filter === type ? 'primary' : 'outline-primary'} mx-1`}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="row">
        {filtered.map(campaign => (
          <div className="col-md-4 mb-4" key={campaign._id}>
            <div className="card h-100 shadow-sm">
              <img src={campaign.imageUrl} className="card-img-top" alt={campaign.name} />
              <div className="card-body">
                <h5 className="card-title">{campaign.name}</h5>
                <p className="card-text">{campaign.description}</p>
                <p><strong>Target:</strong> ₹{campaign.targetAmount}</p>
                <button className="btn btn-success w-100" onClick={() => onSelect(campaign)}>
                  Donate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignList;
