import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '', confirmPassword: '' });
  const [touched, setTouched] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailError = !values.email.trim()
    ? 'Email is required.'
    : !EMAIL_REGEX.test(values.email.trim())
    ? 'Enter a valid email address.'
    : '';
  const passwordError = !values.password.trim()
    ? 'Password is required.'
    : values.password.trim().length < 6
    ? 'Password must be at least 6 characters.'
    : '';
  const confirmError = !values.confirmPassword
    ? 'Please confirm your password.'
    : values.confirmPassword !== values.password
    ? 'Passwords do not match.'
    : '';
  const isFormValid = !emailError && !passwordError && !confirmError;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setApiError('');
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });
    if (!isFormValid || submitting) return;

    setSubmitting(true);
    setApiError('');
    try {
      const email = values.email.trim();
      await registerUser({ email, password: values.password });
      navigate('/login', {
        replace: true,
        state: { message: 'Registration successful. Please sign in.', email },
      });
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Registration failed.');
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
            <label className="form-label" htmlFor="register-email">Email</label>
            <input
              id="register-email"
              name="email"
              type="email"
              className={`form-input ${touched.email && emailError ? 'form-input-error' : ''}`}
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
            />
            {touched.email && emailError && <p className="error-text">{emailError}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-password">Password</label>
            <input
              id="register-password"
              name="password"
              type="password"
              className={`form-input ${touched.password && passwordError ? 'form-input-error' : ''}`}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="At least 6 characters"
            />
            {touched.password && passwordError && <p className="error-text">{passwordError}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-confirm">Confirm Password</label>
            <input
              id="register-confirm"
              name="confirmPassword"
              type="password"
              className={`form-input ${touched.confirmPassword && confirmError ? 'form-input-error' : ''}`}
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-enter password"
            />
            {touched.confirmPassword && confirmError && <p className="error-text">{confirmError}</p>}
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
