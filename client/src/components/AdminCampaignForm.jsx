import React, { useState } from 'react';
import axios from 'axios';

const AdminCampaignForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAmount: '',
    category: ''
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
      // Upload image first
      const campaignData = { ...formData};
      await axios.post('http://localhost:5000/api/campaigns', campaignData);

      setStatus('✅ Campaign added!');
      setFormData({ name: '', description: '', imageUrl: '', targetAmount: '', category: '' });
    } catch (err) {
      setStatus('❌ ' + (err.response?.data?.message || 'Upload failed'));
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Add New Campaign (Admin)</h3>
      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <input className="form-control mb-2" name="name" value={formData.name} onChange={handleChange} placeholder="Campaign Name" required />
        <textarea className="form-control mb-2" name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
        <input className="form-control mb-2" type="number" name="targetAmount" value={formData.targetAmount} onChange={handleChange} placeholder="Target Amount (₹)" required />
        <input className="form-control mb-2" name="category" value={formData.category} onChange={handleChange} placeholder="Category (oldage, orphanage, etc)" required />
        
        <button className="btn btn-success w-100">Add Campaign</button>
        {status && <div className="alert alert-info mt-3 text-center">{status}</div>}
      </form>
    </div>
  );
};

export default AdminCampaignForm;
