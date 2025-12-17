import React, { useState } from 'react';
import axios from 'axios';

const AdminCampaignForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAmount: '',
    campaignType: '',
    image:null,
  });
  
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleFileChange = async (e) => {
    setFormData({
    ...formData,
    image: e.target.files[0],
  });
  }
  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Submitting:", formData);
  try {
    const data = new FormData();

    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('targetAmount', formData.targetAmount);
    data.append('campaignType', formData.campaignType);
    data.append('image', formData.image);

    await axios.post(
      'http://localhost:5000/api/campaigns',
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    setStatus('✅ Campaign added!');
    setFormData({
      name: '',
      description: '',
      targetAmount: '',
      campaignType: '',
      image: null
    });

  } catch (err) {
    console.error(err);
    setStatus('❌ Upload failed');
  }
};


  return (
    <div className="row align-items-center bg-light rounded-4 shadow-sm p-5">
      <h3 className="text-center mb-4 fw-bold text-primary"
    style={{
    fontSize: '2rem',
    textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
    letterSpacing: '1px',
    borderBottom: '3px solid #0d6efd',
    display: 'inline-block',
    paddingBottom: '8px',
    }}>Add New Campaign (Admin)</h3>
      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <input className="form-control mb-2" name="name" value={formData.name} onChange={handleChange} placeholder="Campaign Name" required />
        <select
         className="form-control mb-2"
          name="campaignType"
          value={formData.campaignType}
          onChange={handleChange}
          required>
          <option value="">Select Campaign Type</option>
          <option value="orphanage">Orphanage</option>
          <option value="oldagehome">Old Age Home</option>
          <option value="education">Education</option>
          <option value="medical">Medical</option>
          <option value="onedayevent">One Day Event</option>
          <option value="poorpeople">Poor People</option>
          <option value="other">Other</option>
        </select>

        <textarea className="form-control mb-2" name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
        <input className="form-control mb-2" type="number" name="targetAmount" value={formData.targetAmount} onChange={handleChange} placeholder="Target Amount (₹)" required />
         <input className="form-control mb-2" onChange={handleFileChange} type="file"  name="image"  accept="image/*"  />
        <button className="btn btn-success w-100">Add Campaign</button>
        {status && <div className="alert alert-info mt-3 text-center">{status}</div>}
        {/* Preview the selected image */}
        {formData.image && (<img  src={URL.createObjectURL(formData.image)} alt="Preview" className="img-fluid mb-2" style={{ maxHeight: '200px' }}/>)}
      </form>
    </div>
  );
};

export default AdminCampaignForm;
