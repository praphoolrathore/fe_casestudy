import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login({ onLoginSuccess }) {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [values, setValues] = useState({ email: state?.email || '', password: '' });
  const [touched, setTouched] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailError = !values.email.trim()
    ? 'Email is required.'
    : !EMAIL_REGEX.test(values.email.trim())
    ? 'Enter a valid email address.'
    : '';
  const passwordError = !values.password.trim() ? 'Password is required.' : '';
  const isFormValid = !emailError && !passwordError;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setAuthError('');
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!isFormValid || submitting) return;

    setSubmitting(true);
    setAuthError('');
    try {
      const data = await loginUser({ email: values.email.trim(), password: values.password });
      onLoginSuccess({ token: data.token, user: data.user });
      navigate('/user-details');
    } catch (err) {
      setAuthError(err?.response?.data?.message || 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">Login</h1>
        <p className="page-subtitle">Sign in to continue to user details.</p>

        {state?.message && !authError && (
          <div className="form-success-banner">{state.message}</div>
        )}
        {authError && <div className="form-error-banner">{authError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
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
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              className={`form-input ${touched.password && passwordError ? 'form-input-error' : ''}`}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter password"
            />
            {touched.password && passwordError && <p className="error-text">{passwordError}</p>}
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
