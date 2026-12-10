import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Lecture 163 & 194: SCREAMING_SNAKE_CASE constants for validation rules.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const MIN_NAME_LENGTH = 3;

// Lecture 52 & 145: Functional component declaration with export default at the bottom.
function UserDetails() {
  // Lecture 51 & 59: Separate useState hooks for each form field and touched flags.
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
  });

  const navigate = useNavigate();

  // Compute inline validation errors directly from state on each render.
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

  // Lecture 51 & 59: Arrow-function event handlers update controlled input values.
  const handleFullNameChange = (event) => {
    setFullName(event.target.value);
    if (!touched.fullName) {
      setTouched({ ...touched, fullName: true });
    }
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    if (!touched.email) {
      setTouched({ ...touched, email: true });
    }
  };

  const handlePhoneChange = (event) => {
    setPhone(event.target.value);
    if (!touched.phone) {
      setTouched({ ...touched, phone: true });
    }
  };

  // Lecture 60 & 158: Curried double-arrow handler so onBlur does not execute during render.
  const handleBlur = (field) => () => {
    setTouched({ ...touched, [field]: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ fullName: true, email: true, phone: true });

    if (!isFormValid) {
      return;
    }

    navigate('/welcome');
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">User Details</h1>
        <p className="page-subtitle">Please enter your details to continue.</p>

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
              placeholder="Jane Doe"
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
              placeholder="jane@example.com"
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

          <button type="submit" className="btn" disabled={!isFormValid}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserDetails;
