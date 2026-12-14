import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DEMO_EMAIL = 'rahul@gmail.com';
const DEMO_PASSWORD = 'Password123';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Delay showing field errors until the user edits or blurs an input.
  const [touched, setTouched] = useState({ email: false, password: false });
  const [authError, setAuthError] = useState('');

  const navigate = useNavigate();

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
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true });

    if (!isFormValid) {
      return;
    }

    // Trim email only so accidental spaces in password don't silently pass.
    if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      if (onLoginSuccess) {
        onLoginSuccess();
      }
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

        {/* <div className="demo-hint">
          <strong>Demo Credentials:</strong>
          <div>Email: {DEMO_EMAIL}</div>
          <div>Password: {DEMO_PASSWORD}</div>
        </div> */}

        {authError && <div className="form-error-banner">{authError}</div>}

        {/* Disable native browser tooltips so inline validation messages stay consistent. */}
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
              placeholder="rahul@gmail.com"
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
