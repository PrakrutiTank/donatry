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
    <div className="container mt-4">
      <h3 className="text-center mb-3">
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
