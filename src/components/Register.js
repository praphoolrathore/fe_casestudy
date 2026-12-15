import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  // Delay showing field errors until the user edits or blurs an input.
  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [apiError, setApiError] = useState('');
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
  } else if (password.trim().length < MIN_PASSWORD_LENGTH) {
    passwordError = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  let confirmError = '';
  if (!confirmPassword) {
    confirmError = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    confirmError = 'Passwords do not match.';
  }

  const isFormValid = !emailError && !passwordError && !confirmError;

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setApiError('');
    if (!touched.email) {
      setTouched((prev) => ({ ...prev, email: true }));
    }
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
    setApiError('');
    if (!touched.password) {
      setTouched((prev) => ({ ...prev, password: true }));
    }
  };

  const handleConfirmChange = (event) => {
    setConfirmPassword(event.target.value);
    setApiError('');
    if (!touched.confirmPassword) {
      setTouched((prev) => ({ ...prev, confirmPassword: true }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });

    if (!isFormValid || submitting) {
      return;
    }

    setSubmitting(true);
    setApiError('');

    try {
      const trimmedEmail = email.trim();
      await registerUser({ email: trimmedEmail, password });
      navigate('/login', {
        replace: true,
        state: {
          message: 'Registration successful. Please sign in.',
          email: trimmedEmail,
        },
      });
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Register</h1>
        <p className="page-subtitle">Create an account to get started.</p>

        {apiError && <div className="form-error-banner">{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="register-email">
              Email
            </label>
            <input
              id="register-email"
              type="email"
              className={`form-input ${touched.email && emailError ? 'form-input-error' : ''}`}
              value={email}
              onChange={handleEmailChange}
              onBlur={handleBlur('email')}
              placeholder="you@example.com"
            />
            {touched.email && emailError && <p className="error-text">{emailError}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-password">
              Password
            </label>
            <input
              id="register-password"
              type="password"
              className={`form-input ${touched.password && passwordError ? 'form-input-error' : ''}`}
              value={password}
              onChange={handlePasswordChange}
              onBlur={handleBlur('password')}
              placeholder="At least 6 characters"
            />
            {touched.password && passwordError && (
              <p className="error-text">{passwordError}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-confirm-password">
              Confirm Password
            </label>
            <input
              id="register-confirm-password"
              type="password"
              className={`form-input ${touched.confirmPassword && confirmError ? 'form-input-error' : ''}`}
              value={confirmPassword}
              onChange={handleConfirmChange}
              onBlur={handleBlur('confirmPassword')}
              placeholder="Re-enter password"
            />
            {touched.confirmPassword && confirmError && (
              <p className="error-text">{confirmError}</p>
            )}
          </div>

          <button type="submit" className="btn" disabled={!isFormValid || submitting}>
            {submitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
