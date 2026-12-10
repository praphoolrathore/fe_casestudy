import React from 'react';
import { useNavigate } from 'react-router-dom';

// Lecture 52 & 145: Functional component declaration with export default at the bottom.
function NextPage() {
  // React Router v6 hook for button-driven navigation to /thank-you.
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/thank-you');
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Next Step</h1>
        <p className="page-subtitle">
          You are almost done. Click Continue to complete the process.
        </p>

        <button type="button" className="btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default NextPage;
