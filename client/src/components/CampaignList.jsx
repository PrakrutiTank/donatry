import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CampaignList = ({ onSelect }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [filter, setFilter] = useState('');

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

  const filtered = filter === '' ? campaigns : campaigns.filter(c => c.campaignType === filter);

  return (
    <div className="row align-items-center bg-light rounded-4 shadow-sm p-5">
      <h2 className="text-center mb-4 fw-bold text-primary"
    style={{
    fontSize: '2rem',
    textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
    letterSpacing: '1px',
    borderBottom: '3px solid #0d6efd',
    display: 'inline-block',
    paddingBottom: '8px',
    }}>Active Campaigns</h2>
<div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
  {['oldagehome','orphanage','onedayevent','poorpeople','medical','education','other'].map(type => (
    <button
      key={type}
      className={`btn ${
        filter === type ? 'btn-success' : 'btn-outline-success'
      }`}
      onClick={() => setFilter(type)}
    >
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </button>
  ))}
</div>



    <br></br>


      <div className="row">
        {filtered.length === 0 && (
          <div className="col-12">
            <p className="text-center" style={{ color: "#686868ff" ,fontSize:"40px"}}>No campaigns available.</p>
          </div>
        )}
        {filtered.map(campaign => (
          <div className="col-md-4 mb-4" key={campaign._id}>
            <div className="card h-100 shadow-sm">
          {campaign.image && (<img src={`http://localhost:5000${campaign.image}`}
            className="card-img-top"
            alt={campaign.name}
            style={{ height: '200px', objectFit: 'cover' }}
          />)}              
                <div className="card-body">
                <h5 className="card-title">{campaign.name}</h5>
                <p className="card-text">{campaign.description}</p>
                <p><strong>Target:</strong> ₹ {campaign.targetAmount}</p>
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
