import React, { useState, useEffect } from 'react';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import CampaignList from './components/CampaignList';
import DonationForm from './components/DonationForm';
import DonationList from './components/DonationList';
import AdminCampaignForm from './components/AdminCampaignForm';

const App = () => {
  const [showRegister, setShowRegister] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('name');
    if (token) {
      setIsLoggedIn(true);
      setUsername(name || 'User');
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUsername('');
    setSelectedCampaign(null);
    window.location.reload(); // optional
  };

  return (
    <>
      <div className="container text-center mt-4">
        <h1 className="text-primary mb-3">Donatrly</h1>

        {isLoggedIn ? (
          <>
            <h5 className="mb-3">Welcome, {username} 👋</h5>
            <button onClick={handleLogout} className="btn btn-danger mb-4">
              Logout
            </button>

            {!selectedCampaign ? (
              <>
                <CampaignList onSelect={setSelectedCampaign} />
                <DonationList />
              </>
            ) : (
              <>
                <DonationForm campaign={selectedCampaign} onBack={() => setSelectedCampaign(null)} />
                <DonationList campaignFilter={selectedCampaign.name} />
              </>
            )}
          </>
        ) : (
          <>
            <div className="d-flex justify-content-center mb-4">
              <button
                onClick={() => setShowRegister(true)}
                className={`btn me-2 ${showRegister ? 'btn-primary' : 'btn-outline-primary'}`}
              >
                Register
              </button>
              <button
                onClick={() => setShowRegister(false)}
                className={`btn ${!showRegister ? 'btn-secondary' : 'btn-outline-secondary'}`}
              >
                Login
              </button>
            </div>
            {showRegister ? <RegisterForm /> : <LoginForm />}
          </>
        )}
      </div>

      {/* Show Admin form below main container */}
      {username === 'admin' && (
        <div className="container mb-5">
          <hr />
          <h4>Add a New Campaign (Admin Only)</h4>
          <AdminCampaignForm />
        </div>
      )}
    </>
  );
};

export default App;
