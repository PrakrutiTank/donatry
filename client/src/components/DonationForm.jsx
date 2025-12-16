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
    setFormData((prev) => ({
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
      setStatus('❌ ' + (err.response?.data?.message || 'Error making donation'));
    }
  };

  // Calculate percentage and determine color
  const percent = Math.min((campaign.totalRaised / campaign.targetAmount) * 100, 100);
  let progressClass = 'bg-danger';
  if (percent > 25) progressClass = 'bg-warning';
  if (percent > 50) progressClass = 'bg-info';
  if (percent > 75) progressClass = 'bg-success';
  if (percent >= 100) progressClass = 'bg-primary';

  return (
    <div className="container mt-4">
      <button className="btn btn-outline-secondary mb-3" onClick={onBack}>← Back</button>
      <div className="card shadow p-4">
        <div className="row">
          <div className="col-md-5">
            <img src={campaign.imageUrl} className="img-fluid rounded" alt={campaign.name} />
          </div>
          <div className="col-md-7">
            <h3>{campaign.name}</h3>
            <p>{campaign.description}</p>
            <p><strong>Target:</strong> ₹{campaign.targetAmount}</p>
            <p><strong>Gathered:</strong> ₹{campaign.totalRaised}</p>
            <p><strong>Progress</strong></p>
            <div className="progress mb-3" style={{ height: '20px' }}>
              <div
                className={`progress-bar ${progressClass}`}
                role="progressbar"
                style={{ width: `${percent}%` }}
                aria-valuenow={campaign.totalRaised}
                aria-valuemin="0"
                aria-valuemax={campaign.targetAmount}
              >
                {percent.toFixed(1)}%
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name to show (label)</label>
                <input
                  type="text"
                  name="labelName"
                  value={formData.labelName}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message (optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-control"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-success w-100">Donate</button>
            </form>
            {status && <div className="alert alert-info mt-3">{status}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationForm;
