import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

// Lecture 10 & 50: ReactDOM.createRoot mounts our React tree into #root in public/index.html.
// Lecture 43: BrowserRouter wraps the root app to enable client-side routing without page reloads.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
