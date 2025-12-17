import React, { useState, useEffect } from 'react';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import CampaignList from './components/CampaignList';
import DonationForm from './components/DonationForm';
import DonationList from './components/DonationList';
import AdminCampaignForm from './components/AdminCampaignForm';
import 'bootstrap/dist/css/bootstrap.min.css';
// import donateBg from './assets/donate-bg.jpg'; // import image correctly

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
  };

  return (
    <div
      
    >
      {/* Overlay to make content readable */}
      <div style={{ minHeight: '100vh', backgroundColor: 'rgba(255,255,255,0.05)' }}>
        {/* NAVBAR */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
          <span
            className="navbar-brand fw-bold"
            style={{ cursor: 'pointer' }}
            onClick={() => setSelectedCampaign(null)}
          >
            Donatrly
          </span>

          <div className="ms-auto">
            {!isLoggedIn ? (
              <>
                <button
                  onClick={() => setShowRegister(true)}
                  className={`btn btn-light me-2 ${showRegister ? 'fw-bold' : ''}`}
                >
                  Register
                </button>
                <button
                  onClick={() => setShowRegister(false)}
                  className={`btn btn-outline-light ${!showRegister ? 'fw-bold' : ''}`}
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <span className="text-white me-3">Welcome, {username}</span>
                <button onClick={handleLogout} className="btn btn-danger">
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>

        {/* Donatrly Intro */}
        <div className="container my-5">
          <div className="row align-items-center bg-light rounded-4 shadow-sm p-5">
            {/* TEXT */}
            <div className="col-md-6 text-start">
              <h2 className="fw-bold text-primary mb-3" style={{ fontSize: '2.2rem' }}>
                Donatrly
              </h2>
              <p className="text-secondary mb-3" style={{ fontSize: '1.1rem' }}>
                Donatrly is a transparent and trusted donation platform that connects generous donors
                with meaningful causes across India.
              </p>
              <p className="text-secondary mb-3" style={{ fontSize: '1.1rem' }}>
                Support campaigns focused on education, medical aid, orphanages, old-age homes, and
                social welfare — all in one place.
              </p>
              <p className="fw-semibold text-dark" style={{ fontSize: '1.1rem' }}>
                Every contribution creates real impact and lasting change.
              </p>
            </div>

            {/* IMAGE */}
            <div className="col-md-6 text-center">
              <img
                src="https://static.vecteezy.com/system/resources/previews/010/586/826/non_2x/donate-hand-drawn-concept-of-charity-and-donation-hands-give-and-share-love-to-people-hands-gesture-on-doodle-style-illustration-vector.jpg"
                alt="Donation"
                className="img-fluid rounded-3"
                style={{ maxHeight: '300px' }}
              />
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="container text-center mt-4">
          {isLoggedIn ? (
            <>
              {!selectedCampaign ? (
                <>
                  <CampaignList onSelect={setSelectedCampaign} />
                  <br />
                  <DonationList />
                </>
              ) : (
                <>
                  <DonationForm
                    campaign={selectedCampaign}
                    onBack={() => setSelectedCampaign(null)}
                  />
                  <DonationList campaignFilter={selectedCampaign.name} />
                </>
              )}
            </>
          ) : (
            <>
              {showRegister ? <RegisterForm /> : <LoginForm />}
            </>
          )}
        </div>

        {/* ADMIN SECTION */}
        {username === 'admin' && (
          <div className="container mb-5">
            <br />
            <AdminCampaignForm />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
