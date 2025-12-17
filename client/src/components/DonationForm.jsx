import React, { useState } from 'react';
import axios from 'axios';

const DonationForm = ({ campaign, onBack }) => {
  const [formData, setFormData] = useState({
    labelName: '',
    amount: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/donations`, {
        ...formData,
        campaignName: campaign.name
      });
      setStatus('✅ Donation successful!');
      setFormData({ labelName: '', amount: '', message: '' });
    } catch (err) {
      setStatus('❌ Donation failed',err.message);
    }
  };

  const percent = Math.min(
    (campaign.totalRaised / campaign.targetAmount) * 100,
    100
  );

  return (
    <div className="container mt-4">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>
        ← Back
      </button>

      <div className="card shadow-lg border-0 p-4">
        <div className="row">
          <div className="col-12">

            {/* Image */}
            {campaign.image && (
              <div className="text-center mb-4">
                <img
                  src={`http://localhost:5000${campaign.image}`}
                  alt={campaign.name}
                  className="rounded shadow-sm"
                  style={{
                    width: '100%',
                  }}
                />
              </div>
            )}

            {/* Campaign Info */}
            <h3 className="text-center mb-2">{campaign.name}</h3>
            <p className="text-muted text-center">{campaign.description}</p>

            <div className="d-flex justify-content-between mb-2">
              <span><strong>Target:</strong> ₹{campaign.targetAmount}</span>
              <span><strong>Raised:</strong> ₹{campaign.totalRaised}</span>
            </div>

            {/* Progress */}
            <div className="progress mb-4" style={{ height: '18px' }}>
              <div
                className="progress-bar bg-success"
                style={{ width: `${percent}%` }}
              >
                {percent.toFixed(1)}%
              </div>
            </div>

            {/* Donation Form */}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name to display</label>
                <input
                  type="text"
                  name="labelName"
                  className="form-control"
                  value={formData.labelName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Donation Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  className="form-control"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message (optional)</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-success w-100 py-2">
                ❤️ Donate Now
              </button>
            </form>

            {status && (
              <div className="alert alert-info mt-3 text-center">
                {status}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationForm;
