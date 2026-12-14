import React from 'react';

function ThankYou({ userDetails }) {
  return (
    <div className="app-card">
      <h1 className="page-title">Thank You</h1>
      <p className="page-subtitle">
        {userDetails?.fullName
          ? `Thank you, ${userDetails.fullName}. Your submission is complete. You may now close this tab.`
          : 'Your submission is complete. You may now close this tab.'}
      </p>
    </div>
  );
}

export default ThankYou;
