import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import UserDetails from './components/UserDetails';
import Welcome from './components/Welcome';
import NextPage from './components/NextPage';
import ThankYou from './components/ThankYou';

// Lecture 43: Routes maps each URL path to a React element.
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/user-details" element={<UserDetails />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/next" element={<NextPage />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
