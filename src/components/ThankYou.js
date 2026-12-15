import React from 'react';

function ThankYou({ userDetails }) {
  return (
    <div className="app-card">
      <h1 className="page-title">Thank You</h1>
      <p className="page-subtitle">
        {userDetails?.fullName
          ? `Thank you, ${userDetails.fullName}. Your details have been saved${
              userDetails.id ? ` (Record #${userDetails.id})` : ''
            }.`
          : 'Your submission is complete. You may now close this tab.'}
      </p>
    </div>
  );
}

export default ThankYou;
