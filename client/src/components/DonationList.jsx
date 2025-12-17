import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DonationList = ({ campaignFilter }) => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/donations');
        setDonations(res.data);
      } catch (err) {
        console.error('Failed to fetch donations:', err);
      }
    };
    fetchDonations();
  }, []);

  // Filter donations if a campaign is selected
  const filteredDonations = campaignFilter
    ? donations.filter(d => d.campaignName === campaignFilter)
    : donations;

  return (
    <div className="row align-items-center bg-light rounded-4 shadow-sm p-5">
    <h3
    className="text-center mb-4 fw-bold text-primary"
    style={{
    fontSize: '2rem',
    textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
    letterSpacing: '1px',
    borderBottom: '3px solid #0d6efd',
    display: 'inline-block',
    paddingBottom: '8px',
    }}
    >
    {campaignFilter ? `Donations for "${campaignFilter}"` : 'All Donations'}
    </h3>

      <div className="row">
        {filteredDonations.length === 0 ? (
          <p>No donations found.</p>
        ) : (
          filteredDonations.map((donation, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card p-3 shadow">
                <h5>{donation.labelName}</h5>
                <p>💸 ₹{donation.amount}</p>
                {donation.message && <p className="text-muted">"{donation.message}"</p>}
                <p className="small text-secondary">🕒 {new Date(donation.createdAt).toLocaleString()}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DonationList;
