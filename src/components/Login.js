import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Lecture 163 & 194: Module-level constants use SCREAMING_SNAKE_CASE.
const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'Password123';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lecture 52 & 145: Functional component declaration with export default at the bottom.
function Login() {
  // Lecture 51 & 59: Multiple useState hooks keep each piece of form state separate.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });
  const [authError, setAuthError] = useState('');

  // React Router v6 hook for programmatic navigation after login succeeds.
  const navigate = useNavigate();

  // Compute inline field validation errors from current state.
  let emailError = '';
  if (!email.trim()) {
    emailError = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    emailError = 'Enter a valid email address.';
  }

  let passwordError = '';
  if (!password.trim()) {
    passwordError = 'Password is required.';
  }

  const isFormValid = !emailError && !passwordError;

  // Lecture 51 & 59: Arrow-function event handlers update controlled input state.
  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setAuthError('');
    if (!touched.email) {
      setTouched({ ...touched, email: true });
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setAuthError('');
    if (!touched.password) {
      setTouched({ ...touched, password: true });
    }
  };

  const handleBlur = (field) => () => {
    // Lecture 60 & 158: Curried double-arrow handler avoids calling setState during render.
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (event) => {
    // Prevent default browser form submission, which would reload the page (Lecture 44).
    event.preventDefault();
    setTouched({ email: true, password: true });

    if (!isFormValid) {
      return;
    }

    if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      navigate('/user-details');
    } else {
      setAuthError('Invalid email or password. Use the demo credentials above.');
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Login</h1>
        <p className="page-subtitle">Sign in to continue to user details.</p>

        <div className="demo-hint">
          <strong>Demo Credentials:</strong>
          <div>Email: {DEMO_EMAIL}</div>
          <div>Password: {DEMO_PASSWORD}</div>
        </div>

        {/* Lecture 79: Conditional error rendering using && / ternary */}
        {authError && <div className="form-error-banner">{authError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              className={`form-input ${touched.email && emailError ? 'form-input-error' : ''}`}
              value={email}
              onChange={handleEmailChange}
              onBlur={handleBlur('email')}
              placeholder="demo@example.com"
            />
            {touched.email && emailError && (
              <p className="error-text">{emailError}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className={`form-input ${touched.password && passwordError ? 'form-input-error' : ''}`}
              value={password}
              onChange={handlePasswordChange}
              onBlur={handleBlur('password')}
              placeholder="Enter password"
            />
            {touched.password && passwordError && (
              <p className="error-text">{passwordError}</p>
            )}
          </div>

          <button type="submit" className="btn" disabled={!isFormValid}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
