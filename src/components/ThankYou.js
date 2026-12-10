import React from 'react';

// Lecture 38 & 52: Simple stateless functional component rendering the final view.
function ThankYou() {
  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Thank You</h1>
        <p className="page-subtitle">
          Your submission is complete. You may now close this tab.
        </p>
      </div>
    </div>
  );
}

export default ThankYou;
