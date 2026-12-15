import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLoginSuccess }) {
  const location = useLocation();
  const initialEmail = location.state?.email || '';
  const noticeMessage = location.state?.message || '';

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  // Delay showing field errors until the user edits or blurs an input.
  const [touched, setTouched] = useState({ email: false, password: false });
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
      setTouched((prev) => ({ ...prev, email: true }));
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setAuthError('');
    if (!touched.password) {
      setTouched((prev) => ({ ...prev, password: true }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true });

    if (!isFormValid || submitting) {
      return;
    }

    setSubmitting(true);
    setAuthError('');

    try {
      const data = await loginUser({ email: email.trim(), password });
      if (onLoginSuccess) {
        onLoginSuccess({ token: data.token, user: data.user });
      }
      navigate('/user-details');
    } catch (err) {
      setAuthError(err?.response?.data?.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Login</h1>
        <p className="page-subtitle">Sign in to continue to user details.</p>

        {noticeMessage && !authError && (
          <div className="form-success-banner">{noticeMessage}</div>
        )}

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
              placeholder="you@example.com"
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

          <button type="submit" className="btn" disabled={!isFormValid || submitting}>
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
