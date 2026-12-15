import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserDetails } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const MIN_NAME_LENGTH = 3;

function UserDetails({ initialValues, onSaveUserDetails }) {
  // Seed from saved values so navigating back doesn't clear the form.
  const [fullName, setFullName] = useState(initialValues?.fullName || '');
  const [email, setEmail] = useState(initialValues?.email || '');
  const [phone, setPhone] = useState(initialValues?.phone || '');
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
  });
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  let fullNameError = '';
  if (!fullName.trim()) {
    fullNameError = 'Full Name is required.';
  } else if (fullName.trim().length < MIN_NAME_LENGTH) {
    fullNameError = `Full Name must be at least ${MIN_NAME_LENGTH} characters.`;
  }

  let emailError = '';
  if (!email.trim()) {
    emailError = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    emailError = 'Enter a valid email address.';
  }

  let phoneError = '';
  if (!phone.trim()) {
    phoneError = 'Phone number is required.';
  } else if (!PHONE_REGEX.test(phone.trim())) {
    phoneError = 'Phone number must be exactly 10 digits.';
  }

  const isFormValid = !fullNameError && !emailError && !phoneError;

  const handleFullNameChange = (event) => {
    setFullName(event.target.value);
    setSubmitError('');
    if (!touched.fullName) {
      setTouched((prev) => ({ ...prev, fullName: true }));
    }
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setSubmitError('');
    if (!touched.email) {
      setTouched((prev) => ({ ...prev, email: true }));
    }
  };

  const handlePhoneChange = (event) => {
    setPhone(event.target.value);
    setSubmitError('');
    if (!touched.phone) {
      setTouched((prev) => ({ ...prev, phone: true }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ fullName: true, email: true, phone: true });

    if (!isFormValid || submitting) {
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const response = await saveUserDetails({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });

      if (onSaveUserDetails) {
        onSaveUserDetails(response.details);
      }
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
          <label className="form-label" htmlFor="user-full-name">
            Full Name
          </label>
          <input
            id="user-full-name"
            type="text"
            className={`form-input ${touched.fullName && fullNameError ? 'form-input-error' : ''}`}
            value={fullName}
            onChange={handleFullNameChange}
            onBlur={handleBlur('fullName')}
            placeholder="Test Rathore"
          />
          {touched.fullName && fullNameError && (
            <p className="error-text">{fullNameError}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-email">
            Email
          </label>
          <input
            id="user-email"
            type="email"
            className={`form-input ${touched.email && emailError ? 'form-input-error' : ''}`}
            value={email}
            onChange={handleEmailChange}
            onBlur={handleBlur('email')}
            placeholder="rathore@gmail.com"
          />
          {touched.email && emailError && (
            <p className="error-text">{emailError}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-phone">
            Phone
          </label>
          <input
            id="user-phone"
            type="tel"
            className={`form-input ${touched.phone && phoneError ? 'form-input-error' : ''}`}
            value={phone}
            onChange={handlePhoneChange}
            onBlur={handleBlur('phone')}
            placeholder="9876543210"
          />
          {touched.phone && phoneError && (
            <p className="error-text">{phoneError}</p>
          )}
        </div>

        <button type="submit" className="btn btn-auto" disabled={!isFormValid || submitting}>
          {submitting ? 'Saving...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default UserDetails;
