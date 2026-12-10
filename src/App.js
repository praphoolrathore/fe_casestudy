import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Lecture 52 & 145: Functional component declaration with export default at the bottom.
// Lecture 43: Routes maps URL paths to React elements.
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="page-container">
            <div className="card">
              <h1 className="page-title">Case Study App</h1>
              <p className="page-subtitle">Project foundation ready.</p>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
