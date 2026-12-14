import React from 'react';

function ThankYou({ userDetails, onLogout }) {
  return (
    <div className="page-container">
      <div className="card">
        <div className="card-header">
          <h1 className="page-title">Thank You</h1>
          {onLogout && (
            <button type="button" className="btn-logout" onClick={onLogout}>
              Logout
            </button>
          )}
        </div>
        <p className="page-subtitle">
          {userDetails?.fullName
            ? `Thank you, ${userDetails.fullName}. Your submission is complete. You may now close this tab.`
            : 'Your submission is complete. You may now close this tab.'}
        </p>
      </div>
    </div>
  );
}

export default ThankYou;
