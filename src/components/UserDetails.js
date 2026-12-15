import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserDetails } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

function UserDetails({ initialValues, onSaveUserDetails }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    fullName: initialValues?.fullName || '',
    email: initialValues?.email || '',
    phone: initialValues?.phone || '',
  });
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fullNameError = !values.fullName.trim()
    ? 'Full Name is required.'
    : values.fullName.trim().length < 3
    ? 'Full Name must be at least 3 characters.'
    : '';
  const emailError = !values.email.trim()
    ? 'Email is required.'
    : !EMAIL_REGEX.test(values.email.trim())
    ? 'Enter a valid email address.'
    : '';
  const phoneError = !values.phone.trim()
    ? 'Phone number is required.'
    : !PHONE_REGEX.test(values.phone.trim())
    ? 'Phone number must be exactly 10 digits.'
    : '';
  const isFormValid = !fullNameError && !emailError && !phoneError;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setSubmitError('');
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, phone: true });
    if (!isFormValid || submitting) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await saveUserDetails({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
      });
      onSaveUserDetails(res.details);
      navigate('/welcome');
    } catch (err) {
      setSubmitError(err?.response?.data?.message || 'Failed to save user details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-card">
      <h1 className="page-title">User Details</h1>
      <p className="page-subtitle">Please enter your details to continue.</p>

      {submitError && <div className="form-error-banner">{submitError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="user-full-name">Full Name</label>
          <input
            id="user-full-name"
            name="fullName"
            type="text"
            className={`form-input ${touched.fullName && fullNameError ? 'form-input-error' : ''}`}
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Test Rathore"
          />
          {touched.fullName && fullNameError && <p className="error-text">{fullNameError}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-email">Email</label>
          <input
            id="user-email"
            name="email"
            type="email"
            className={`form-input ${touched.email && emailError ? 'form-input-error' : ''}`}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="rathore@gmail.com"
          />
          {touched.email && emailError && <p className="error-text">{emailError}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-phone">Phone</label>
          <input
            id="user-phone"
            name="phone"
            type="tel"
            className={`form-input ${touched.phone && phoneError ? 'form-input-error' : ''}`}
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="9876543210"
          />
          {touched.phone && phoneError && <p className="error-text">{phoneError}</p>}
        </div>

        <button type="submit" className="btn btn-auto" disabled={!isFormValid || submitting}>
          {submitting ? 'Saving...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default UserDetails;
